"use client";

type RawMainProps = {
  html: string;
};

export function RawMain({ html }: RawMainProps) {
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
