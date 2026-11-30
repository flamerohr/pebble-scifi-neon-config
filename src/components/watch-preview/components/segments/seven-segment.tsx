import { useMemo, type FC, type SVGAttributes } from "react";
import { digitTypeBase } from "./helpers/segment-digit-type-base";
import { digitTypeTall } from "./helpers/segment-digit-type-tall";
import { digitTypeBiased } from "./helpers/segment-digit-type-biased";

interface SevenSegmentProps extends SVGAttributes<SVGElement> {
  digit: number;
  digitType?: string;
}

export const SevenSegment: FC<SevenSegmentProps> = ({ digit, digitType, ...props }) => {
  const segments = useMemo(() => {
    switch (digit) {
      case 0:
        return [1, 1, 1, 1, 1, 1, 0];
      case 1:
        return [0, 1, 1, 0, 0, 0, 0];
      case 2:
        return [1, 1, 0, 1, 1, 0, 1];
      case 3:
        return [1, 1, 1, 1, 0, 0, 1];
      case 4:
        return [0, 1, 1, 0, 0, 1, 1];
      case 5:
        return [1, 0, 1, 1, 0, 1, 1];
      case 6:
        return [1, 0, 1, 1, 1, 1, 1];
      case 7:
        return [1, 1, 1, 0, 0, 0, 0];
      case 8:
        return [1, 1, 1, 1, 1, 1, 1];
      case 9:
        return [1, 1, 1, 1, 0, 1, 1];
      default:
        return [];
    }
  }, [digit]);

  const paths = useMemo(() => {
    switch (digitType) {
      case "1":
        return digitTypeTall;
      case "2":
        return digitTypeBiased;
      default:
        return digitTypeBase;
    }
  }, [digitType])

  if (segments.length !== 7) {
    return null;
  }
  return (
    <g {...props}>
      {segments.map((segment, index) =>
        <path
          key={`segment-${index}`}
          className={!!segment ? "time-active" : "inactive"}
          d={paths[index]}
        />)}
    </g>
  );
};
