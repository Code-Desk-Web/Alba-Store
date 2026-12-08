import { BadgeCheck, Star } from 'lucide-react';

interface CustomerReview {
  id: string;
  name: string;
  city: string;
  product: string;
  quote: string;
  timeLabel: string;
}

const CUSTOMER_REVIEWS: CustomerReview[] = [
  {
    id: 'rev-1',
    name: 'Salma Hossam',
    city: 'Zamalek, Cairo',
    product: 'Custom Oud Perfume',
    quote:
      'البرفيوم التركيب ثباته وهمي بجد والباكيدجينج تحفة، قعد على هدومي لحد تاني يوم كأنه أوريجينال بالظبط!',
    timeLabel: '2 days ago',
  },
  {
    id: 'rev-2',
    name: 'Nourhan Tarek',
    city: 'New Cairo',
    product: 'Paloma Architectural Tote',
    quote:
      'El tote bag gamed awy fel ha2ee2a, el leather quality w el box packaging luxury gdn. Worth every pound!',
    timeLabel: '4 days ago',
  },
  {
    id: 'rev-3',
    name: 'Mariam El-Sayed',
    city: 'Alexandria',
    product: 'Gold Layered Necklace',
    quote:
      'السلسلة شيك جداً وبجد مابتغيرش لون خالص مع اللبس اليومي، تفاصيلها راقية أوي واللمعة هادية.',
    timeLabel: '1 week ago',
  },
  {
    id: 'rev-4',
    name: 'Youssef Adel',
    city: 'Sheikh Zayed',
    product: 'Eau de Lumière Perfume',
    quote:
      'Rehet Eau de Lumière hadya w classy awy, w el courier wasalny Sheikh Zayed f youmein bas.',
    timeLabel: '1 week ago',
  },
  {
    id: 'rev-5',
    name: 'Farida Mahmoud',
    city: 'Maadi, Cairo',
    product: 'Velvet Rose Custom Blend',
    quote:
      'طلبت 100ml Extrait برفيوم تركيب والتركيز خطير، فواحة جداً وكل صحابي سألوني حاطة إيه!',
    timeLabel: '2 weeks ago',
  },
  {
    id: 'rev-6',
    name: 'Hana Sherif',
    city: 'Heliopolis',
    product: 'Solis Brushed Cuff & Ring',
    quote:
      'El cuff w el signet ring shaklhom delicate awy fel lebs w mabyeswedoosh ma3 el mayya, 10/10!',
    timeLabel: '2 weeks ago',
  },
  {
    id: 'rev-7',
    name: 'Reem Khaled',
    city: 'Mansoura',
    product: 'Sienna Flap Crossbody',
    quote:
      'الشنطة وصلتني المنصورة متغلفة تحفة في البوكس بتاعها، الجلد ناعم والتقفيل نضيف فوق الوصف.',
    timeLabel: '3 weeks ago',
  },
  {
    id: 'rev-8',
    name: 'Kareem Mostafa',
    city: '6th of October',
    product: 'Custom Oud Perfume',
    quote:
      'Tany mara atlob men Alba, el custom blend sabat 12 sa3a kamleen w el customer service mohtarama gdn.',
    timeLabel: '3 weeks ago',
  },
];

function ReviewBubbleCard({ review }: { review: CustomerReview }) {
  return (
    <article className="w-[300px] sm:w-[350px] shrink-0 bg-[#FFFFFF] border border-[#1C1917]/10 rounded-2xl rounded-tl-sm p-5 shadow-[0_6px_24px_rgba(28,25,23,0.05)] flex flex-col justify-between gap-4 transition-transform duration-300 hover:-translate-y-0.5">
      <div>
        {/* Top Meta: 5 Gold Stars + Verified Buyer */}
        <div className="flex items-center justify-between gap-3">
          <div
            className="flex items-center gap-0.5 text-[#C5A059]"
            aria-label="5 out of 5 stars"
          >
            {[0, 1, 2, 3, 4].map((star) => (
              <Star
                key={star}
                className="w-3.5 h-3.5 fill-[#C5A059] text-[#C5A059]"
                strokeWidth={1.5}
              />
            ))}
          </div>

          <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#9A7836]">
            <BadgeCheck className="w-3.5 h-3.5 text-[#C5A059]" strokeWidth={1.75} />
            <span>Verified Buyer</span>
          </span>
        </div>

        {/* Chat-Bubble Message Quote */}
        <p
          dir="auto"
          className="mt-3.5 font-sans text-[14px] leading-[1.65] text-[#1C1917]"
        >
          “{review.quote}”
        </p>
      </div>

      {/* Footer: Customer + Specific Product Purchased */}
      <div className="pt-3.5 border-t border-[#1C1917]/8 flex items-end justify-between gap-3">
        <div className="min-w-0">
          <p className="font-sans text-xs font-semibold text-[#1C1917] truncate">
            {review.name}
          </p>
          <p className="font-sans text-[11px] text-[#6B6560] truncate">
            {review.city} · {review.timeLabel}
          </p>
        </div>

        <span className="font-sans text-[11px] font-medium text-[#9A7836] text-right truncate max-w-[145px]">
          {review.product}
        </span>
      </div>
    </article>
  );
}

export function CustomerReviewsSection() {
  return (
    <section
      id="reviews"
      className="border-t border-[#1C1917]/10 bg-[#F2EFE9]/65 py-16 sm:py-20 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 mb-10 sm:mb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="font-sans text-xs uppercase tracking-[0.2em] text-[#9A7836] font-medium">
            Community Notes
          </p>
          <h2
            style={{ textWrap: 'balance' }}
            className="mt-2 font-display text-3xl sm:text-4xl font-medium text-[#1C1917] leading-tight"
          >
            Loved by Our Community
          </h2>
          <p className="mt-2 font-sans text-sm sm:text-[15px] text-[#6B6560]">
            Real Review From Our Clients
          </p>
        </div>

        <p className="font-sans text-xs text-[#6B6560] tabular-nums">
          4.9 / 5.0 average across Egypt · Hover any note to pause
        </p>
      </div>

      {/* Smooth Infinite Marquee Track */}
      <div className="relative marquee-wrapper">
        {/* Soft Gradient Edge Vignettes */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-24 z-10 bg-gradient-to-r from-[#F4F1EC] to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-24 z-10 bg-gradient-to-l from-[#F4F1EC] to-transparent"
        />

        <div className="flex w-max animate-alba-marquee">
          {/* Track Copy 1 */}
          <div className="flex items-stretch gap-5 sm:gap-6 pr-5 sm:pr-6">
            {CUSTOMER_REVIEWS.map((review) => (
              <ReviewBubbleCard key={`track1-${review.id}`} review={review} />
            ))}
          </div>

          {/* Track Copy 2 for seamless infinite loop */}
          <div
            className="flex items-stretch gap-5 sm:gap-6 pr-5 sm:pr-6"
            aria-hidden="true"
          >
            {CUSTOMER_REVIEWS.map((review) => (
              <ReviewBubbleCard key={`track2-${review.id}`} review={review} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
