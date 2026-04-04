interface Props {
  children: string;
}

function Question({ children }: Props) {
  return <p>{children}</p>;
}

export default Question;
