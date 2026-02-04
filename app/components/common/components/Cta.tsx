import { Suspense } from "react";
import Link from "next/link";
import { linkResolver, Link as LinkType } from "@/app/lib/linkResolver";

type CallToAction = {
  heading?: string;
  text?: string;
  buttonText?: string;
  link?: LinkType;
};

type CtaProps = {
  block: CallToAction;
  index?: number;
};

export default function CTA({ block }: CtaProps) {
  return (
    <div className="container my-12">
      <div className="bg-gray-50 border border-gray-100 rounded-2xl max-w-3xl">
        <div className="px-12 py-12 flex flex-col gap-6">
          <div className="max-w-xl flex flex-col gap-3">
            <h2 className="text-3xl font-bold tracking-tight text-black sm:text-4xl">
              {block.heading}
            </h2>
            <p className="text-lg leading-8 text-gray-600">{block.text}</p>
          </div>

          <Suspense fallback={null}>
            <div className="flex items-center gap-x-6 lg:mt-0 lg:flex-shrink-0">
              {block.link && (
                <Link
                  href={linkResolver(block.link)}
                  className="rounded-full flex gap-2 mr-6 items-center bg-black hover:bg-red-500 focus:bg-cyan-500 py-3 px-6 text-white transition-colors duration-200"
                >
                  {block.buttonText || 'Learn More'}
                </Link>
              )}
            </div>
          </Suspense>
        </div>
      </div>
    </div>
  );
}
