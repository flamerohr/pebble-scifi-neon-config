import { useMemo, type FC, type SVGAttributes } from "react";
import { digitTypeTallOne } from "./helpers/segment-digit-type-tall";
import { digitTypeBiasedOne } from "./helpers/segment-digit-type-biased";
import { digitTypeBaseOne } from "./helpers/segment-digit-type-base";

interface TwoSegmentOneProps extends SVGAttributes<SVGElement> {
  digit: number;
  digitType?: string;
}

export const TwoSegmentOne: FC<TwoSegmentOneProps> = ({ digit, digitType, ...props }) => {
  const segments = useMemo(() => {
    switch (digit) {
      case 0:
        return [0, 0];
      case 1:
        return [1, 1];
      default:
        return [];
    }
  }, [digit]);

  const paths = useMemo(() => {
    switch (digitType) {
      case "1":
        return digitTypeTallOne;
      case "2":
        return digitTypeBiasedOne;
      default:
        return digitTypeBaseOne;
    }
  }, [digitType])

  if (segments.length !== 2) {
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
