import Header from "@/components/Header";
import { NAV } from "@/lib/nav";
import Motion from "@/components/Motion";
import { FlipTile, Panels, Quotes, Slider } from "@/components/Interactive";
import Hero from "@/components/Hero";

const I = (n: string) => `/img/${n}.webp`;

function Lines({ lines, className = "" }: { lines: React.ReactNode[]; className?: string }) {
  return (
    <h2 className={`display ${className}`} data-lines>
      {lines.map((l, k) => (
        <span className="line-mask" key={k}><span>{l}</span></span>
      ))}
    </h2>
  );
}

const WA = "https://wa.me/6282147212780";
const MAIL = "mailto:hello@jellyfishvillasbali.com?subject=Reservation%20enquiry";

export default function Home() {
  return (
    <>
      <Motion />
      <Header />
      <main>
        <Hero />

        {/* STAY */}
        <section id="stay" className="frame tone-sand">
          <div className="stay" style={{ height: "100%" }}>
            <div className="stay-copy">
              <Lines className="h-lg" lines={[<>We invite</>, <>you to slow down.</>]} />
              <div data-rise style={{ display: "grid", gap: 18 }}>
                <p className="lede">
                  A hidden cluster of boutique villas behind Banana Lounge pool club, steps from the Impossibles Beach track.
                </p>
                <p className="lede">Plush bedding, private pools, unhurried service and good food from breakfast to happy hour.</p>
              </div>
              <div className="facts" data-rise>
                <div><b>6</b><span>Private villas</span></div>
                <div><b>5&nbsp;min</b><span>Walk to the ocean</span></div>
                <div><b>100+</b><span>Five-star reviews</span></div>
              </div>
              <div className="ph fill" data-clip>
                <div className="inner" data-speed="0.1"><img src={I("balcony")} alt="Villa balcony over the garden" loading="lazy" /></div>
              </div>
            </div>
            <div className="stay-media">
              <div className="ph tall" data-clip>
                <div className="inner" data-speed="0.12"><img src={I("pool-lady")} alt="Guest relaxing in a plunge pool" /></div>
              </div>
              <div className="flip" tabIndex={0} data-clip>
                <div className="flip-in">
                  <div className="flip-face"><img src={I("path")} alt="Garden path between the villas" loading="lazy" /></div>
                  <div className="flip-face flip-back"><img src={I("jungle")} alt="Green tunnel to the villas" loading="lazy" /></div>
                </div>
              </div>
              <div className="flip" tabIndex={0} data-clip>
                <div className="flip-in">
                  <div className="flip-face"><img src={I("door")} alt="Villa doors opening to the pool" loading="lazy" /></div>
                  <div className="flip-face flip-back"><img src={I("bath")} alt="Indoor-outdoor bathroom" loading="lazy" /></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* VILLAS */}
        <section id="villas" className="frame tone-ink">
          <div className="villas" style={{ height: "100%" }}>
            <div className="villas-head">
              <Lines className="h-lg" lines={[<>Two ways to stay</>]} />
              <a href="#contact" className="btn"><span>Check availability</span></a>
            </div>
            <div className="villas-grid">
              <article className="villa" data-clip>
                <Slider label="One Bedroom Plunge Pool Villa" images={[I("bed"), I("pool-round"), I("flowers"), I("mirror"), I("corridor")]} />
                <div className="villa-info">
                  <h3 className="display h-md">One Bedroom Pool Villa</h3>
                  <span className="caps">Up to 3 adults</span>
                  <div className="chips"><span>King or twin</span><span>Plunge pool</span><span>Indoor-outdoor bath</span><span>Smart TV</span></div>
                </div>
              </article>
              <article className="villa" data-clip>
                <Slider label="Two Bedroom Plunge Pool Villa" delay={900} images={[I("living"), I("balcony"), I("hut"), I("screen"), I("gate")]} />
                <div className="villa-info">
                  <h3 className="display h-md">Two Bedroom Pool Villa</h3>
                  <span className="caps">Up to 6 adults</span>
                  <div className="chips"><span>Two bathrooms</span><span>Larger deck</span><span>Lounge</span><span>Plunge pool</span></div>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* INCLUSIONS */}
        <section id="inclusions" className="frame tone-sand2">
          <div className="incl" style={{ height: "100%" }}>
            <div className="incl-copy">
              <Lines className="h-lg" lines={[<>Every stay</>, <>includes</>]} />
              <div data-rise style={{ display: "grid", gap: 18 }}>
                <p className="lede">The details are taken care of, so the only plan is the pool.</p>
                <span className="flip-hint">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3"><path d="M3 12a9 9 0 0 1 15.5-6.2L21 8M21 3v5h-5M21 12a9 9 0 0 1-15.5 6.2L3 16M3 21v-5h5" /></svg>
                  Hover or tap a card to turn it
                </span>
              </div>
              <div data-rise style={{ display: "grid", gap: 4 }} className="small">
                <span>Check in from 2pm, check out by 11am</span>
                <span>Late check out on request</span>
              </div>
              <div className="ph fill" data-clip>
                <div className="inner" data-speed="0.1"><img src={I("hut")} alt="Garden villa with plunge pool" loading="lazy" /></div>
              </div>
            </div>
            <div className="incl-grid" data-flipgrid>
              <FlipTile wide front={I("dining")} title="Daily breakfast" text="À la carte, served in your villa or poolside at Banana Lounge." />
              <FlipTile front={I("bar")} title="Sunset cocktail" text="One on us, every evening." />
              <FlipTile front={I("float")} title="E-Butler" text="Massages, dinners and transfers arranged with a message." />
              <FlipTile front={I("mirror")} title="Turn-down service" text="Daily housekeeping and an evening refresh." />
              <FlipTile front={I("upstairs")} title="In-villa dining" text="A full menu from 7am to 10pm." />
              <FlipTile wide front={I("leaves")} title="Fibre WiFi" text="High-speed internet across every villa, plus a desk for the odd email." />
            </div>
          </div>
        </section>

        {/* LOUNGE */}
        <section id="lounge" className="frame lounge">
          <div className="lounge-bg" data-speed="0.2"><img src={I("lounge-pool")} alt="Banana Lounge pool club" loading="lazy" /></div>
          <div className="lounge-shade" />
          <div className="lounge-inner">
            <div className="lounge-copy">
              <img src={I("banana-sign")} alt="Banana Lounge Bali sign" style={{ width: 150, height: 100, objectFit: "cover" }} loading="lazy" data-clip />
              <Lines className="h-xl" lines={[<>Banana</>, <>Lounge</>]} />
              <p className="lede" data-rise><span>Our pool club and restaurant at the front of the villas, yours to use all day.</span></p>
              <div className="hours" data-rise>
                <div><b>7am</b><span>Breakfast</span></div>
                <div><b>4–6pm</b><span>Happy hour</span></div>
                <div><b>Sunset</b><span>Ocean View Deck</span></div>
              </div>
            </div>
            <div className="lounge-stack">
              <div className="ph a" data-speed="-0.25"><img src={I("upstairs")} alt="Upstairs lounge at Banana Lounge" loading="lazy" /></div>
              <div className="ph b" data-speed="0.3"><img src={I("bar")} alt="Bartenders mixing cocktails" loading="lazy" /></div>
            </div>
          </div>
        </section>

        {/* EVENTS */}
        <section id="events" className="frame tone-sand">
          <div className="events" style={{ height: "100%" }}>
            <div className="events-head">
              <Lines className="h-lg" lines={[<>Celebrate in the garden</>]} />
              <a href="#contact" className="btn"><span>Plan an event</span></a>
            </div>
            <Panels
              items={[
                { title: "Weddings", img: I("wedding"), text: "Intimate ceremonies to lavish receptions, with trusted planners on hand." },
                { title: "Private parties", img: I("wedding-party"), text: "Milestone birthdays, hens and everything in between." },
                { title: "Corporate", img: I("party"), text: "Team retreats and offsites with tailored planning." },
                { title: "Retreats", img: I("retreat"), text: "Yoga, wellness and women’s lifestyle retreats by the pool." },
              ]}
            />
          </div>
        </section>

        {/* REVIEWS */}
        <section id="reviews" className="frame tone-ink">
          <div className="reviews" style={{ height: "100%" }}>
            <div className="rev-media">
              <div className="ph" data-clip>
                <div className="inner" data-speed="0.14"><img src={I("yoga")} alt="Sunset yoga on the deck" loading="lazy" /></div>
              </div>
              <div className="rev-badge"><b>100+</b><span>Five-star Google reviews</span></div>
            </div>
            <div className="rev-body">
              <Lines className="h-lg" lines={[<>Guests say it best</>]} />
              <Quotes
                items={[
                  { q: "The rooms and beds were extremely comfortable, with high end bedding, finishes and decor. Will definitely be booking again.", by: "AJ Cameron", img: I("living") },
                  { q: "Special shout outs to the delicious food, the style of the furnishings and the attentiveness of the staff.", by: "Greg Liston", img: I("dining") },
                  { q: "The staff are lovely and attentive, the food is beautiful and the owners made me feel very welcome.", by: "Kate Stone", img: I("pool-round") },
                  { q: "The rooms are super comfy and have everything you need. The restaurant food is delicious!", by: "AJ & Graeme Cameron", img: I("bed") },
                ]}
              />
            </div>
          </div>
        </section>

        {/* CONTACT (last section, fits with footer) */}
        <section id="contact" className="frame tone-sand">
          <div className="contact" style={{ height: "100%" }}>
            <div className="contact-copy">
              <Lines className="h-lg" lines={[<>Your villa is waiting</>]} />
              <div className="rows" data-rise>
                <a href={WA} target="_blank" rel="noopener"><small>WhatsApp</small>+62 821-4721-2780</a>
                <a href={MAIL}><small>Email</small>hello@jellyfishvillasbali.com</a>
                <a href="https://maps.google.com/?q=Jellyfish+Villas+Bingin+Bali" target="_blank" rel="noopener" style={{ gridColumn: "1 / -1" }}>
                  <small>Find us</small>Gang Sedana, Jl Tanjung Simah, Labuan Sait, Pecatu, Bali 80361
                </a>
              </div>
              <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }} data-rise>
                <a href={MAIL} className="btn"><span>Make a reservation</span></a>
                <a href={WA} target="_blank" rel="noopener" className="btn"><span>Message us</span></a>
              </div>
              <div className="ph fill" data-clip>
                <div className="inner" data-speed="0.1"><img src={I("aerial")} alt="Aerial view of the pool and villas" loading="lazy" /></div>
              </div>
            </div>
            <div className="contact-media">
              <div className="flip" tabIndex={0} data-clip>
                <div className="flip-in">
                  <div className="flip-face"><img src={I("penida")} alt="Nusa Penida coastline" loading="lazy" /></div>
                  <div className="flip-face flip-back"><img src={I("lounge-tall")} alt="Lounge by the pool" loading="lazy" /></div>
                </div>
              </div>
              <div className="flip" tabIndex={0} data-clip>
                <div className="flip-in">
                  <div className="flip-face"><img src={I("kiss")} alt="Wedding couple at Jellyfish Villas" loading="lazy" /></div>
                  <div className="flip-face flip-back"><img src={I("pool-round")} alt="Round plunge pool" loading="lazy" /></div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <a href="#home" className="logo" aria-label="Back to top">
          <img src="/img/logo-word-sand.png" alt="Jellyfish Boutique Villas" width={1364} height={403} />
        </a>
        <nav className="foot-links" aria-label="Footer">
          {NAV.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}
        </nav>
        <div className="foot-meta">
          <a href="https://www.instagram.com/jellyfishvillasbali/" target="_blank" rel="noopener">Instagram</a> ·{" "}
          <a href="https://www.facebook.com/jellyfishvillasbali" target="_blank" rel="noopener">Facebook</a>
          <br />© {new Date().getFullYear()} Jellyfish Boutique Villas, Bingin Bali
        </div>
      </footer>
    </>
  );
}
