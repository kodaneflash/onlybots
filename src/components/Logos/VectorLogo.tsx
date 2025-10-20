
interface VectorLogoProps {
  width?: number;
  height?: number;
  className?: string;
}

export const VectorLogo = ({
  width = 140,
  height = 25,
  className = "",
}: VectorLogoProps) => {
  return (
    <div 
      className={`font-bold of-gradient-text ${className}`}
      style={{ 
        width: width,
        height: height,
        fontSize: '24px',
        letterSpacing: '-0.02em',
        display: 'flex',
        alignItems: 'center'
      }}
    >
      OnlyBots
    </div>
  );
};