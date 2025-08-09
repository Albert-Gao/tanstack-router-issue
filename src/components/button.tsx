export const Button = ({
  onClick,
  children,
}: {
  onClick: () => void;
  children: React.ReactNode;
}) => (
  <button className="border p-2 rounded block" type="button" onClick={onClick}>
    {children}
  </button>
);
