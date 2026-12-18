import { content } from '../../data/content';

export default function Rating({ value }: { value: number }) {
  return (
    <span
      className="inline-flex items-center gap-1 font-medium text-amber-600"
      aria-label={content.common.ratingLabel(value)}
    >
      <span aria-hidden="true">{content.icons.star}</span>
      <span aria-hidden="true">{value.toFixed(1)}</span>
    </span>
  );
}
