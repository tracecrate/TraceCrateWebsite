"""Run after npm run build. Starts a throwaway API fixture and local Next server.
No production database, credentials or content is accessed.
"""
import os, json, subprocess, threading, time, re
from pathlib import Path
from urllib.request import Request, urlopen, HTTPRedirectHandler, build_opener
from urllib.error import HTTPError
from urllib.parse import urlsplit
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from html.parser import HTMLParser
from concurrent.futures import ThreadPoolExecutor

ROOT=Path(__file__).resolve().parents[1]
DOMAIN=os.environ.get("NEXT_PUBLIC_SITE_URL","https://tracecrate.com").rstrip("/")
DESIGNS=json.loads((ROOT/"src/content/design-services.json").read_text())
def service(slug,title,detail=None):
    design=DESIGNS.get(slug,{})
    return {"uuid":"fixture-"+slug,"slug":slug,"title":title,"summary":"Fixture summary for "+title,
            "description":"Fixture content","sort_order":1,"is_featured":True,
            "sub_services":design.get("sub_services",[]),"detail":detail if detail is not None else design.get("detail")}
services=[
 service("seo","Search Engine Optimisation"),
 service("web-development","Website design and development"),
 service("ordered","Ordered service",{"sections":[
     {"type":"hero","position":1,"title":"First hero"},
     {"type":"statistics","position":2,"source":"company"},
     {"type":"points","position":3,"items":[{"title":"Standalone point"}]},
     {"type":"hero","position":4,"title":"Second hero"},
     {"type":"process","position":5,"title":"Process","items":[{"title":"First step"}]},
 ]}),
 service("nohero","Service without a leading hero",{"sections":[
     {"type":"points","position":1,"items":[{"title":"First point"}]},
     {"type":"hero","position":2,"title":"Late hero"},
 ]}),
]
def post(slug,title):
    return dict(uuid="fixture-"+slug,slug=slug,title=title,excerpt="Fixture article excerpt.",
        created_at="2025-01-01T00:00:00Z",updated_at="2025-02-01T00:00:00Z",image_url="/tc/logo.webp",
        category=dict(name="SEO",slug="seo"),is_featured=True,author=dict(name="Fixture Author"),
        elements=[dict(type="heading",text="Legacy first H3",level=3,sort_order=1),
                  dict(type="paragraph",text="First-request article content.",sort_order=2),
                  dict(type="heading",text="Valid subsection",level=3,sort_order=3)])
posts=[post("sample-post","Sample **SEO** Article"),post("second-post","Second Article")]
# Use existing webp bytes with unique fixture URLs, so the CMS design-slot
# metadata does not replace the record-specific attributes being tested.
posts[0].update(cover_image_url="/tc/door.webp?fixture=cover", cover_image_alt="Cover doorway", cover_image_title="Cover image title",
    thumbnail_url="/tc/shield.webp?fixture=thumb", thumbnail_alt="Thumbnail shield", thumbnail_title="Thumbnail image title",
    hero_image=dict(url="/tc/our-goal.webp?fixture=hero", alt="Article hero visual", title="Hero image title"))
posts[0]["elements"].append(dict(type="image", url="/tc/contact-support.webp?fixture=block", alt="Body image alt", image_title="Body image title", sort_order=4))
posts[1].update(cover_image_url="/tc/profile.webp?fixture=fallback", cover_image_alt="Fallback cover alt", cover_image_title="Fallback cover title",
    thumbnail_url="/tc/profile.webp?fixture=fallback", thumbnail_alt="Second Article", thumbnail_title=None)
services.append(service("blank-hero","Blank hero service",{"sections":[
    {"type":"hero","position":0,"title":"   ","highlight":" "},
    {"type":"points","position":1,"items":[{"title":"First point"}]},
]}))
services[-1]["media"]={"icon_svg_url":"/tc/shield.webp?fixture=icon","icon_alt":"Custom icon alt","icon_title":"Custom icon title"}

class Fixture(BaseHTTPRequestHandler):
    offline=False
    def do_GET(self):
        path=urlsplit(self.path).path.removeprefix("/api/v1")
        status=200
        if self.offline:
            data={};status=503
        elif path=="/site-content":
            data={"data":{"images":{},"pages":{},"text":{"home.Hero.span.3":{"value":"CMS fixture heading "},"home.Hero.span.1":{"value":""}}}}
        elif path=="/services":data={"data":services,"last_page":1}
        elif path.startswith("/services/"):
            key=path.rsplit("/",1)[-1];record=next((s for s in services if key in (s["uuid"],s["slug"])),None)
            data={"data":record};status=200 if record else 404
        elif path=="/blogs":
            data=dict(data=posts,last_page=1,blogs=posts,categories=[dict(name="All",slug="all"),dict(name="SEO",slug="seo")],active_category="all",pagination=dict(page=1,total_pages=2,total_items=2))
        elif path.startswith("/blogs/"):
            key=path.rsplit("/",1)[-1];record=next((p for p in posts if key in (p["uuid"],p["slug"])),None)
            data={"data":dict(record,related_blogs=[p for p in posts if p!=record])} if record else {};status=200 if record else 404
        elif path=="/faqs":data={"data":[dict(question="What is SEO?",answer="Fixture FAQ answer.")]}
        elif path=="/teams":data={"data":[],"last_page":1}
        else:data={};status=404
        body=json.dumps(data).encode()
        self.send_response(status);self.send_header("Content-Type","application/json");self.send_header("Content-Length",str(len(body)));self.end_headers();self.wfile.write(body)
    def log_message(self,*args):pass

class Page(HTMLParser):
    def __init__(self):
        super().__init__();self.tag=None;self.txt="";self.headings=[];self.title="";self.description="";self.canonical=[];self.schemas=[];self.robots="";self.links=[];self.images=[];self.main=False;self.heading_scope=[]
    def handle_starttag(self,t,attrs):
        a=dict(attrs)
        if t=="main": self.main=True
        if t in [f"h{i}" for i in range(1,7)]+["title"] or (t=="script" and a.get("type")=="application/ld+json"):
            self.tag=t;self.txt=""
        if t=="link" and a.get("rel")=="canonical":self.canonical.append(a.get("href"))
        if t=="meta" and a.get("name")=="description": self.description=a.get("content","")
        if t=="meta" and a.get("name")=="robots": self.robots=a.get("content","")
        if t=="a": self.links.append(a.get("href",""))
        if t=="img": self.images.append(a)
        if t in [f"h{i}" for i in range(1,7)]: self.heading_scope.append((t,self.main))
    def handle_data(self,d):
        if self.tag:self.txt+=d
    def handle_endtag(self,t):
        if t=="main": self.main=False
        if self.tag!=t:return
        if t=="title":self.title=self.txt
        elif t=="script":self.schemas.append(json.loads(self.txt))
        else:self.headings.append((int(t[1])," ".join(self.txt.split())))
        self.tag=None

api=ThreadingHTTPServer(("127.0.0.1",0),Fixture)
threading.Thread(target=api.serve_forever,daemon=True).start()
port=3128
env={**os.environ,"API_URL":f"http://127.0.0.1:{api.server_port}/api/v1","NEXT_PUBLIC_SITE_URL":DOMAIN}
class NoRedirect(HTTPRedirectHandler):
    def redirect_request(self,*args,**kwargs): return None
def request(path,agent="Googlebot",redirect=True):
    req=Request(f"http://127.0.0.1:{port}"+path,headers={"User-Agent":agent})
    try:
        with (urlopen(req,timeout=25) if redirect else build_opener(NoRedirect).open(req,timeout=25)) as response:
            return response.status,response.read().decode(),response.headers
    except HTTPError as e:return e.code,e.read().decode(),e.headers
def verify(path):
    status,raw,headers=request(path); assert status==200,(path,status)
    page=Page();page.feed(raw)
    heads=page.headings;h1=[t for n,t in heads if n==1]
    assert len(h1)==1 and h1[0],(path,heads)
    assert heads[0][0]==1,(path,"first heading must be H1",heads)
    assert all(in_main for _,in_main in page.heading_scope),(path,"heading outside page main",page.heading_scope)
    assert all(t for _,t in heads),(path,"empty heading",heads)
    assert all(b[0]<=a[0]+1 for a,b in zip(heads,heads[1:])),(path,"skipped heading",heads)
    assert page.title and page.description,(path,"missing metadata")
    expected=DOMAIN+path if path!="/" else DOMAIN
    assert [x.rstrip("/") for x in page.canonical]==[expected.rstrip("/")],(path,page.canonical)
    assert all("alt" in i for i in page.images),(path,"image missing alt")
    schemas={s.get("@type"):s for s in page.schemas}
    assert "ProfessionalService" in schemas,(path,schemas)
    if path=="/":
        assert "FAQPage" in schemas and "CMS fixture heading" in h1[0] and "IMPOSSIBLE" in h1[0]
    if path.startswith("/services/"):assert "Service" in schemas
    if path.startswith("/blog/"):
        assert "BlogPosting" in schemas and "BreadcrumbList" in schemas
        assert schemas["BlogPosting"]["author"]["name"]=="Fixture Author"
        assert "**" not in schemas["BlogPosting"]["headline"]
        assert "First-request article content." in raw
        assert any("sample-post" in h or "second-post" in h for h in page.links if "twitter.com/intent" in h)
        assert not any(t=="Share this article" for _,t in heads)
    def require_image(src, alt, title):
        assert any(i.get("src")==src and i.get("alt")==alt and i.get("title")==title for i in page.images),(path,src,alt,title)
    if path == "/blog":
        require_image("/tc/door.webp?fixture=cover","Cover doorway","Cover image title")
        require_image("/tc/shield.webp?fixture=thumb","Thumbnail shield","Thumbnail image title")
        require_image("/tc/profile.webp?fixture=fallback","Fallback cover alt","Fallback cover title")
    if path == "/blog/sample-post":
        require_image("/tc/our-goal.webp?fixture=hero","Article hero visual","Hero image title")
        require_image("/tc/contact-support.webp?fixture=block","Body image alt","Body image title")
    if path == "/services":
        require_image("/tc/shield.webp?fixture=icon","Custom icon alt","Custom icon title")
    if path in ("/services/nohero","/services/blank-hero"):
        assert heads[0][1] in ("Service without a leading hero","Blank hero service"), (path,heads)
    print("PASS",path,flush=True)
    return page
try:
    proc=subprocess.Popen(["node","node_modules/next/dist/bin/next","start","--hostname","127.0.0.1","--port",str(port)],cwd=ROOT,env=env,stdout=subprocess.DEVNULL)
    try:
        for _ in range(50):
            try:
                if request("/robots.txt")[0]==200:break
            except OSError:time.sleep(.2)
        paths=["/","/about","/services","/blog","/contact","/privacy-policy","/terms-of-service","/career","/case-studies"]+[f"/services/{s['slug']}" for s in services]+[f"/blog/{p['slug']}" for p in posts]
        errors=[]
        with ThreadPoolExecutor(max_workers=4) as pool:
            for path,future in [(p,pool.submit(verify,p)) for p in paths]:
                try:future.result()
                except Exception as x:errors.append(f"{path}: {x}")
        status,robots,_=request("/robots.txt")
        assert status==200 and f"Sitemap: {DOMAIN}/sitemap.xml" in robots and "localhost" not in robots
        assert "Allow: /api/storage/" in robots
        status,xml,_=request("/sitemap.xml")
        assert status==200 and all(DOMAIN+path in xml for path in paths)
        assert "localhost" not in xml and "fixture-" not in xml
        print("PASS robots.txt and sitemap.xml",flush=True)
        p=verify("/blog?page=2")
        assert "Page 2" in p.title
        status,html,_=request("/blog?category=seo");p=Page();p.feed(html);assert "noindex" in p.robots
        for path,canonical in [("/blog/fixture-sample-post","/blog/sample-post"),("/services/fixture-ordered","/services/ordered")]:
            status,_,headers=request(path,redirect=False);assert status==308 and headers["Location"]==canonical,(path,status,headers)
        for path in ["/blog/missing","/services/missing"]:
            status,html,_=request(path);assert status==404,(path,status)
            # Next may deliver not-found through its React error boundary;
            # 404 status and noindex must still be returned.
            assert 'content="noindex"' in html and "Page not found" in html,(path,"missing not-found UI/noindex")
            assert 'content="index, follow"' not in html,(path,"conflicting robots metadata")
        print("PASS paginated and filtered metadata, alias redirects and missing records")
        if os.environ.get("TRACECRATE_BROWSER_TEST")=="1":
            from playwright.sync_api import sync_playwright
            with sync_playwright() as pw:
                browser=pw.chromium.launch(executable_path=os.environ.get("CHROMIUM_PATH","/usr/bin/chromium"),args=["--no-sandbox"])
                for width,height in [(1440,900),(390,844)]:
                    tab=browser.new_page(viewport={"width":width,"height":height})
                    for route in ["/","/about","/services","/blog","/blog/sample-post","/services/nohero","/services/blank-hero","/contact"]:
                        tab.goto(f"http://127.0.0.1:{port}"+route,wait_until="domcontentloaded")
                        assert tab.locator("h1").count()==1,(route,width)
                        first=tab.locator("main h1, main h2, main h3, main h4, main h5, main h6").first
                        assert first.evaluate("e => e.tagName")== "H1" and first.is_visible(),(route,width)
                    tab.goto(f"http://127.0.0.1:{port}/blog",wait_until="domcontentloaded")
                    for title in ["Cover image title","Thumbnail image title","Fallback cover title"]:
                        img=tab.locator(f'img[title="{title}"]').first
                        img.scroll_into_view_if_needed()
                        img.hover()
                        assert img.evaluate("""e => {const b=e.getBoundingClientRect(),x=b.left+b.width/2,y=b.top+b.height/2;return document.elementFromPoint(x,y)===e}"""),(title,width)
                    tab.close()
                browser.close()
            print("PASS desktop/mobile heading visibility and blog image hover hit-testing")
        Fixture.offline=True
        status,html,_=request("/services/seo");page=Page();page.feed(html)
        assert status==200 and "noindex" in page.robots, "Fallback preview must not be indexed"
        status,xml,_=request("/sitemap.xml")
        assert status==200 and "/services/seo" not in xml and "/blog/sample-post" not in xml
        print("PASS API outage: service preview noindex and no synthetic sitemap URLs")
        if errors: raise AssertionError("\n".join(errors))
        print(f"PASS {len(paths)} content routes + pagination, crawl files, aliases and missing routes")
    finally:proc.terminate();proc.wait(timeout=10)
finally:api.shutdown()
