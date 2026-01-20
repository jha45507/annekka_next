type SnapProps = {
  className?: string;
  children: React.ReactNode;
};

const Snap: React.FC<SnapProps> = ({ className, children }) => (
  <div className={className}>{children}</div>
);

export default Snap;