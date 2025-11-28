import { Icon } from "@iconify/react";

const IconText = ({ iconName, displayText, active, compact = false }) => {
  return (
    <div className="flex items-center justify-start">
      <div className={compact ? "px-2 py-1" : "px-5 py-2  "}>
        <Icon icon={iconName} color={active ? "white" : "gray"} fontSize={compact ? 15 : 28} />
      </div>
      <div className={`${active ? "text-white" : "text-gray-400"} text-sm font-semibold`}>
        {displayText}
      </div>
    </div>
  );
};

export default IconText;
