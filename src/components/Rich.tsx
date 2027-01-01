import { Fragment } from "react";

/** Hiện chuỗi trong locale, phần nằm giữa **...** được in đậm. */
export default function Rich({ text }: { text: string }) {
  return text.split("**").map((part, i) =>
    i % 2 ? (
      // Cụm "trước → sau" không được xuống dòng giữa chừng.
      <strong key={i} style={part.includes("→") ? { whiteSpace: "nowrap" } : undefined}>
        {part}
      </strong>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    ),
  );
}
