"use client";
import {useId,useState} from "react";

export default function FaqAccordion({items}:{items:string[][]}) {
  const [open,setOpen]=useState(0);
  const faqId=useId();
  return (
            <div
              className="
                flex flex-col
                gap-[16px]

                md:gap-[20px]
                xl:gap-[25px]
              "
            >
              {items.map(([question, answer], index) => {
                const isOpen = open === index;
                const questionId = `${faqId}-question-${index}`;
                const answerId = `${faqId}-answer-${index}`;

                return (
                  <article
                    key={`${question}-${index}`}
                    className="
                      overflow-hidden
                      rounded-[12px]
                      border border-black/[0.07]
                      bg-white

                      md:rounded-[16px]
                      xl:rounded-[18px]
                    "
                  >
                    {/* FAQ Question */}
                    <button
                      id={questionId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={answerId}
                      onClick={() =>
                        setOpen((previous) => (previous === index ? -1 : index))
                      }
                      className="
                        flex w-full cursor-pointer
                        items-center justify-between
                        gap-[15px]

                        min-h-[55px]
                        px-[14px] py-[12px]

                        text-left
                        text-[13px]
                        font-semibold
                        leading-[1.4]

                        transition-colors duration-200
                        hover:bg-neutral-50

                        md:min-h-[62px]
                        md:px-[16px]
                        md:text-[15px]

                        xl:min-h-[68px]
                        xl:px-[16px]
                        xl:py-[15px]
                        xl:text-[17px]
                      "
                    >
                      <span>
                        
                        {question}
                      </span>

                      {/* Plus / Minus Icon */}
                      <span
                        aria-hidden="true"
                        className="
                          relative flex
                          h-[24px] w-[24px]
                          shrink-0
                          items-center justify-center
                        "
                      >
                        {/* Horizontal Line */}
                        <span
                          className="
                            absolute h-[2px]
                            w-[19px]
                            rounded-full bg-black
                          "
                        />

                        {/* Vertical Line */}
                        <span
                          className={`
                            absolute h-[19px]
                            w-[2px]
                            rounded-full bg-black
                            transition-transform
                            duration-300
                            ${isOpen ? "scale-y-0" : "scale-y-100"}
                          `}
                        />
                      </span>
                    </button>

                    {/* Animated Answer */}
                    <div
                      id={answerId}
                      role="region"
                      aria-labelledby={questionId}
                      aria-hidden={!isOpen}
                      inert={!isOpen}
                      className={`
                        grid
                        transition-[grid-template-rows]
                        duration-300 ease-in-out
                        motion-reduce:transition-none

                        ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}
                      `}
                    >
                      <div className="overflow-hidden">
                        <div
                          className="
                            bg-black text-white

                            px-[14px] py-[15px]

                            text-[13px]
                            font-medium
                            leading-[1.55]

                            md:px-[16px]
                            md:py-[16px]
                            md:text-[15px]

                            xl:px-[16px]
                            xl:py-[17px]
                            xl:text-[17px]
                          "
                        >
                          <p>{answer}</p>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
  );
}
