import { useEffect, useState, type FC } from "react";
import { ColonSegment } from "./segments/colon-segment";
import { SevenSegment } from "./segments/seven-segment";
import PreviewPeriod from "./preview-period";
import { TwoSegmentOne } from "./segments/two-segment-one";

interface PreviewTimeProps {
  time12h?: boolean;
  borderPadding: { w: number; h: number };
  scale: number;
  width: number;
  heightOffset: number;
  matrixSize?: number;
  digitType?: string;
}

export const PreviewTime: FC<PreviewTimeProps> = ({
  time12h,
  borderPadding,
  scale,
  width,
  heightOffset,
  matrixSize = 4,
  digitType,
}) => {
  const xOffset = (time12h ? 5 * 0.3 : 5) * scale;
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const time = () => {
      setNow(new Date());

      timer = setTimeout(time)
    };
    let timer = setTimeout(time, 30);

    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <g transform={`translate(${borderPadding.w} ${heightOffset})`}>
        {time12h ? (
          <TwoSegmentOne
            digit={Math.floor((now.getHours() % 12) / 10)}
            digitType={digitType}
            transform={`translate(${5 * scale * 0} 0) scale(${scale})`}
          />
        ) : (
          <SevenSegment
            digit={Math.floor(now.getHours() / 10)}
            digitType={digitType}
            transform={`translate(${5 * scale * 0} 0) scale(${scale})`}
          />
        )}
        <SevenSegment
          digit={(time12h ? now.getHours() % 12 : now.getHours()) % 10}
          digitType={digitType}
          transform={`translate(${xOffset + 5 * scale * 0} 0) scale(${scale})`}
        />
        <ColonSegment
          transform={`translate(${xOffset + 5 * scale * 1} 0) scale(${scale * 0.3})`}
        />
        <SevenSegment
          digit={Math.floor(now.getMinutes() / 10)}
          digitType={digitType}
          transform={`translate(${xOffset + 5 * scale * 1.3} 0) scale(${scale})`}
        />
        <SevenSegment
          digit={now.getMinutes() % 10}
          digitType={digitType}
          transform={`translate(${xOffset + 5 * scale * 2.3} 0) scale(${scale})`}
        />
      </g>
      {time12h && (
        <PreviewPeriod
          borderPadding={borderPadding}
          height={heightOffset}
          width={width}
          scale={scale}
          isPm={now.getHours() >= 12}
          matrixSize={matrixSize}
        />
      )}
    </>
  );
};

export default PreviewTime;
