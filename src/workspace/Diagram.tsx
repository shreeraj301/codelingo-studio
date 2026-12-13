const pairs = [
  ["Element", "Opening tag", "Label", "Closing tag"],
  ["Document", "Landmark", "Heading", "Content"],
  ["Box model", "Margin", "Border", "Padding", "Content"],
  ["Type scale", "14px", "18px", "24px"],
  ["Flex row", "01", "02", "03"],
  ["Grid tracks", "1fr", "2fr"],
  ["Spacing scale", "4px", "8px", "16px", "24px"],
  ["Breakpoints", "375px", "768px", "1024px"],
  ["Interaction", "Rest", "Focus", "Disabled"],
  ["seats < 3", "1 → true", "2 → true", "3 → false"],
];
export function Diagram({ unit }: { unit: number }) {
  const [caption, ...labels] = pairs[unit];
  return (
    <div className={"figure f" + unit}>
      <strong>{caption}</strong>
      <div>
        {labels.map((label) => (
          <span key={label}>{label}</span>
        ))}
      </div>
    </div>
  );
}
