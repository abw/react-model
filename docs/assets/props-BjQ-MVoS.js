var e=`interface CounterProps {
  initialCount: number,
  className?: string
}

const Counter = ({
  initialCount,
  className
}: CounterProps) => {
  const [count, setCount] = useState(initialCount)

  return {
    count, setCount, className
  }
}

`;export{e as default};