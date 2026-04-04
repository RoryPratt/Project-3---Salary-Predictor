interface Props {
  index: number;

  children: string;
}

function Question({ children, index }: Props) {
  return <p>{children}</p>;
}

export default Question;
