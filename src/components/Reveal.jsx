import useInView from './useInView.js';

export default function Reveal({ as: Tag = 'div', className = '', children, ...rest }) {
  const [ref, seen] = useInView();
  return (
    <Tag ref={ref} className={`reveal ${seen ? 'seen' : ''} ${className}`} {...rest}>
      {children}
    </Tag>
  );
}
