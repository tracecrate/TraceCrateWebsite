import type { Block } from "@/lib/contentTypes";
import MediaImage from "@/components/ui/MediaImage";
export default function ArticleBlocks({ blocks }: { blocks: Block[] }) {
    let hasH2 = false;
    return (
        <div className="story-copy">
            {[...blocks]
                .sort((a, b) => a.sort_order - b.sort_order)
                .map((b, i) => {
                    const key = b.id || i;
                    switch (b.type) {
                        case "heading": {
                            if (!b.text?.trim()) return null;
                            const requestedH3 = Number(b.level) === 3;
                            const Heading = requestedH3 && hasH2 ? "h3" : "h2";
                            if (Heading === "h2") hasH2 = true;
                            return <Heading key={key} className={requestedH3 ? "text-2xl font-bold" : "text-2xl font-bold md:text-3xl"}><Inline text={b.text}/></Heading>;
                        }
                        case "paragraph":
                            return (
                                <p key={key}>
                                    <Inline text={b.text}/>
                                </p>
                            );
                        case "image":
                            return (
                                <figure key={key}>
                                    <MediaImage
                                        src={b.url}
                                        alt={b.alt || ""} title={b.image_title}
                                        className="w-full rounded-2xl"
                                    />
                                    <figcaption className="text-sm text-neutral-600">
                                        {b.caption}
                                    </figcaption>
                                </figure>
                            );
                        case "quote":
                            return (
                                <blockquote
                                    key={key}
                                    className="rounded-2xl bg-teal-50 p-6 font-medium text-teal-950 md:p-9"
                                >
                                    <Inline text={b.text}/>
                                    {b.author && (
                                        <cite className="block text-sm">
                                            — {b.author}
                                        </cite>
                                    )}
                                </blockquote>
                            );
                        case "list": {
                            const List = b.style === "ordered" ? "ol" : "ul";
                            return (
                                <List
                                    key={key}
                                    className={
                                        "pl-7 " +
                                        (List === "ol"
                                            ? "list-decimal"
                                            : "list-disc")
                                    }
                                >
                                    {b.items.map((text, n) => (
                                        <li key={n}><Inline text={text}/></li>
                                    ))}
                                </List>
                            );
                        }
                    }
                })}
        </div>
    );
}

function Inline({text}:{text:string}) {
    return text.split(/(\*\*[^*\n]+\*\*|_[^_\n]+_|\+\+[^+\n]+\+\+|\[[^\]\n]+\]\(https?:\/\/[^\s)]+\))/g).map((part,i)=>{
        if(i%2===0)return part;
        if(part.startsWith('**'))return <strong key={i}>{part.slice(2,-2)}</strong>;
        if(part.startsWith('_'))return <em key={i}>{part.slice(1,-1)}</em>;
        if(part.startsWith('++'))return <u key={i}>{part.slice(2,-2)}</u>;
        const j=part.indexOf('](');
        return <a key={i} className="underline text-teal-700" rel="noopener noreferrer" href={part.slice(j+2,-1)}>{part.slice(1,j)}</a>;
    });
}
