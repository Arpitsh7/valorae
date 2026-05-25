import React from "react";

export const Container = ({
  className = "",
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) => {
  return (
    <div className={"max-w-screen-xl  mr-0 mx-auto,className"}>{children}</div>
  );
};
