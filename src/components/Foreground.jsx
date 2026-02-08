import React, { useRef } from "react";
import Card from "./Card";

const Foreground = () => {
const data = [
  {
    description: "This is description which is displaying.",
    filesize: "0.8 Mb",
    close: true,
    tag: { isOpen: true, title: "Download", tagColor: "green" },
  },
  {
    description: "Project report for the client presentation.",
    filesize: "1.2 Mb",
    close: false,
    tag: { isOpen: true, title: "Upload", tagColor: "blue" },
  },
  {
    description: "UI design assets and icon pack.",
    filesize: "3.5 Mb",
    close: true,
    tag: { isOpen: true, title: "Delete", tagColor: "red" },
  },
  {
    description: "Source code backup for version 2.1.",
    filesize: "5.0 Mb",
    close: false,
    tag: { isOpen: false, title: "Sync", tagColor: "green" },
  },
  {
    description: "Meeting notes and action items.",
    filesize: "0.6 Mb",
    close: true,
    tag: { isOpen: true, title: "Open", tagColor: "blue" },
  },
  {
    description: "Compressed archive of old projects.",
    filesize: "7.8 Mb",
    close: false,
    tag: { isOpen: false, title: "Extract", tagColor: "red" },
  },
];

  const ref = useRef(null);
  return (
    <div
      ref={ref}
      className="fixed p-4 top-0 left-0 w-full h-full flex flex-wrap gap-10 z-3"
    >
      {data.map((item, index) => (
        <Card data={item} reference={ref} />
      ))}
    </div>
  );
};

export default Foreground;
