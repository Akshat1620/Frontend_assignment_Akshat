import SectionTitle from './SectionTitle';
import TestimonialCard from './TestimonialCard';

const reviews = [
  {
    review: 'The plants arrived in gorgeous condition and the packaging was lovely. The care instructions were very helpful.',
    name: 'Aanya Patel',
    title: 'Product Designer',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=90&q=80',
    rating: 5,
  },
  {
    review: 'My home feels more alive and fresh. I love how easy the site was to browse and choose the right plant.',
    name: 'Rohan Singh',
    title: 'Marketing Lead',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=90&q=80',
    rating: 5,
  },
  {
    review: 'The packaging, quick delivery, and product quality were all excellent. These plants are great for busy lifestyles.',
    name: 'Meera Kapoor',
    title: 'Interior Stylist',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=90&q=80',
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section id="about" className="pt-16">
      <div className="mx-auto max-w-7xl px-6 md:px-8">
        <SectionTitle title="Customer reviews" subtitle="Loved by plant lovers" />
        <div className="grid gap-6 md:grid-cols-3">
          {reviews.map((item) => (
            <TestimonialCard key={item.name} {...item} />
          ))}
        </div>
      </div>
    </section>
  );
}
