
interface radialSeparatorsProps {
    count: number;
    style: object;
}
interface separatorProps {
    turns: number;
    style: object;
}
function Separator({ turns, style}: separatorProps) {
  return (
    <div
      style={{
        position: "absolute",
        height: "100%",
        transform: `rotate(${turns}turn)`
      }}
    >
      <div style={style} />
    </div>
  );
}

function RadialSeparators({count, style}: radialSeparatorsProps) {
  const turns = 1 / count;
  const arrayFrom = Array.from({length: count});

   
  return arrayFrom.map((_, index) => (
    <Separator key={`separator-${index}`} turns={index * turns} style={style} />
  ));
}

export default RadialSeparators;
