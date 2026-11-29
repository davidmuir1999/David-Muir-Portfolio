import Image from "next/image";

export function Avatar() {
  return (
    <div className="relative h-48 w-48 lg:h-60 lg:w-60 mx-auto rounded-full bg-slate-200 dark:bg-slate-800 shadow-inner overflow-hidden border-4 border-slate-100 dark:border-slate-900 transition-colors">
      {/*
        Portrait source (1365×2048) with the face slightly left of centre.
        Zoom 1.35× so head and shoulders fill the circle, then nudge right/down
        so the face sits centred horizontally with head just above centre.
      */}
      <Image
        src="/headshot.jpg"
        alt="Headshot of David Muir"
        fill
        priority
        sizes="(min-width: 1024px) 330px, 260px"
        className="object-cover object-top scale-135 translate-x-[6%] translate-y-[2%]"
      />
    </div>
  );
}
