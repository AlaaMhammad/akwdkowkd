interface HealthScoreProps {
  score: number;
  label: string;
  size?: 'sm' | 'md' | 'lg';
}

export function HealthScore({ score, label, size = 'md' }: HealthScoreProps) {
  const sizes = {
    sm: { container: 'w-16 h-16', stroke: 4, text: 'text-xs', label: 'text-[9px]' },
    md: { container: 'w-20 h-20', stroke: 5, text: 'text-sm', label: 'text-[10px]' },
    lg: { container: 'w-28 h-28', stroke: 6, text: 'text-xl', label: 'text-xs' },
  };

  const config = sizes[size];
  const radius = size === 'sm' ? 28 : size === 'md' ? 35 : 50;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;

  // Color based on score
  const getColor = (score: number) => {
    if (score >= 90) return 'stroke-cyan-500';
    if (score >= 75) return 'stroke-emerald-500';
    if (score >= 60) return 'stroke-amber-500';
    return 'stroke-orange-500';
  };

  return (
    <div className="flex flex-col items-center gap-1">
      <div className={`relative ${config.container}`}>
        {/* Background Circle */}
        <svg className="transform -rotate-90 w-full h-full">
          <circle
            cx="50%"
            cy="50%"
            r={radius}
            className="stroke-gray-200"
            strokeWidth={config.stroke}
            fill="none"
          />
          {/* Progress Circle */}
          <circle
            cx="50%"
            cy="50%"
            r={radius}
            className={`${getColor(score)} transition-all duration-1000 ease-out`}
            strokeWidth={config.stroke}
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            fill="none"
          />
        </svg>
        
        {/* Score Text */}
        <div className="absolute inset-0 flex items-center justify-center">
          <span className={`${config.text} font-bold text-gray-900`}>
            {score}%
          </span>
        </div>
      </div>
      
      {/* Label */}
      <span className={`${config.label} text-gray-600 font-medium`}>
        {label}
      </span>
    </div>
  );
}
