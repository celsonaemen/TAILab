import type { HTMLAttributes } from "react";

type MathMLProps = HTMLAttributes<MathMLElement> & {
  display?: "block" | "inline";
  movablelimits?: "true" | "false";
  columnalign?: string;
  width?: string;
};

declare module "react" {
  namespace JSX {
    interface IntrinsicElements {
      math: MathMLProps;
      mrow: MathMLProps;
      mi: MathMLProps;
      mo: MathMLProps;
      mn: MathMLProps;
      mtext: MathMLProps;
      mspace: MathMLProps;
      msup: MathMLProps;
      msub: MathMLProps;
      munder: MathMLProps;
      mover: MathMLProps;
      mfrac: MathMLProps;
      mtable: MathMLProps;
      mtr: MathMLProps;
      mtd: MathMLProps;
    }
  }
}
