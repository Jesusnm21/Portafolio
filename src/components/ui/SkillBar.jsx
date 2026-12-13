export const SkillBar = ({ skillName, percentage }) => {
  return (
    <div>
      <div className="flex justify-between items-center text-sm mb-2">
        <span className="text-[#cbd5e1] font-medium">{skillName}</span>
        <span className="text-[#38bdf8] font-mono font-semibold text-xs">{percentage}</span>
      </div>
      <div className="w-full bg-[#030a18]/80 rounded-full h-2 border border-[#38bdf8]/15 overflow-hidden">
        <div
          className="h-full rounded-full progress-bar-fill"
          style={{ width: percentage }}
        ></div>
      </div>
    </div>
  );
};
