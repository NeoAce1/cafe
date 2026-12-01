import { useState } from 'react';
import { Armchair, Bean, Coffee, Plug, Wifi } from 'lucide-react';
import { CAFE_INFO } from '../data/menuData';

const VIBE_PILLARS = [
  {
    icon: Bean,
    title: 'Locally Sourced Philippine Beans',
    detail:
      'Direct-trade harvests from smallholder farms in Atok, Benguet and Mt. Apo, Davao—roasted weekly for balanced sweetness.',
  },
  {
    icon: Armchair,
    title: 'Cozy, Unhurried Seating',
    detail:
      'Sunlit acacia tables, cushioned linen banquettes, and quiet corner nooks made for lingering over a second cup.',
  },
  {
    icon: Wifi,
    title: 'Reliable Free Fiber Wi-Fi',
    detail:
      'Complimentary high-speed connection for every guest—no time limits or password hoops.',
  },
  {
    icon: Plug,
    title: 'Power Outlets at Every Bench',
    detail:
      'Recessed universal outlets tucked beneath our wall banquettes and communal reading table.',
  },
];

export function StorySection() {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section id="story" className="py-16 sm:py-24 bg-[#F2ECE2]/65 border-b border-[#2C1E16]/10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Photography Column */}
          <div className="lg:col-span-5">
            <div className="h-full min-h-[300px] sm:min-h-[380px] overflow-hidden rounded-xl border border-[#2C1E16]/10 bg-[#EAE1D3]">
              {!imgFailed ? (
                <img
                  src={CAFE_INFO.storyImage}
                  alt="Warm sunlit linen banquette seating and acacia tables inside Silong Coffee"
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="h-full w-full flex flex-col items-center justify-center p-8 text-center text-[#2C1E16]/50">
                  <Coffee className="h-12 w-12 mb-3" aria-hidden="true" />
                  <p className="font-serif text-lg text-[#2C1E16]">Silong Coffee Interior</p>
                </div>
              )}
            </div>
          </div>

          {/* Right Narrative & Amenities Column */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="text-xs font-semibold tracking-[0.06em] text-[#A85339] mb-2">
              Our Story &amp; Space
            </p>
            <h2
              className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-[#2C1E16] mb-4"
              style={{ textWrap: 'balance' }}
            >
              A quiet shade in the middle of Quezon City.
            </h2>
            <p className="text-base text-[#2C1E16]/80 leading-relaxed mb-8 max-w-2xl">
              Named after the Tagalog word for shelter, Silong Coffee was built as a calm
              neighborhood third place on Maginhawa—where local Philippine harvests meet warm
              hospitality, thoughtful acoustics, and daylight.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6 pt-6 border-t border-[#2C1E16]/10">
              {VIBE_PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div key={pillar.title} className="space-y-1.5">
                    <div className="flex items-center gap-2.5 text-[#2C1E16]">
                      <Icon className="h-4 w-4 text-[#A85339] shrink-0" aria-hidden="true" />
                      <h3 className="font-serif text-lg font-medium">{pillar.title}</h3>
                    </div>
                    <p className="text-sm text-[#2C1E16]/75 leading-relaxed">{pillar.detail}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
