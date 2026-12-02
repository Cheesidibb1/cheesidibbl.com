import Link from "next/link";
import WindowFrame from "@/components/win95/window-frame";

interface ShopNoticeProps {
  title: string;
  children: React.ReactNode;
}

/** Win95 message box used for unconfigured / empty / error states. */
export default function ShopNotice({ title, children }: ShopNoticeProps) {
  return (
    <WindowFrame title={title} className="mx-auto max-w-xl">
      <div className="flex gap-4">
        <span className="text-3xl" aria-hidden="true">
          ⚠
        </span>
        <div className="flex flex-col gap-3 text-sm">{children}</div>
      </div>
      <div className="mt-5 flex justify-end">
        <Link href="/" className="w95-btn w95-btn--default">
          OK
        </Link>
      </div>
    </WindowFrame>
  );
}
