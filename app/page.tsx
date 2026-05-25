"use client";

import ArtSection from "@/components/ArtSection";
import MistReveal from "@/components/MistReveal";

export default function HomePage() {
  return (
    <main className="bg-[#F9F7F2] text-[#1A1A1A] overflow-x-hidden">
      {/* Washi Paper Texture */}
      <div
        className="
          fixed
          inset-0
          pointer-events-none
          opacity-[0.04]
          bg-[url('/textures/washi.png')]
          bg-repeat
          z-0
        "
      />

      {/* HERO */}
      <section className="relative min-h-screen flex items-center px-8 lg:px-24">
        <MistReveal>
          <div className="max-w-5xl">
            <p className="uppercase tracking-[0.35em] text-sm text-[#D4AF37] mb-6">
              16th Century Japanese Artist
            </p>

            <h1
              className="
                font-serif
                text-6xl
                md:text-8xl
                xl:text-[10rem]
                leading-none
                tracking-tight
              "
            >
              Hasegawa Tōhaku
            </h1>

            <p className="mt-10 max-w-2xl text-lg md:text-xl leading-relaxed text-neutral-700">
              By Torin M Anderson
            </p>
          </div>
        </MistReveal>
      </section>

      {/* Intro */}
<ArtSection
  title="The life of Hasegawa Tōhaku"
  art_title="Pine Trees Screen"
  subtitle="Introduction"
  description="
    Hasegawa Tōhaku (1539–1610) started his career as a Buddhist painter in Nanao. After moving to Kyoto, he studied with and competed against the well known Kanō school. Eventually, however, he began rejecting the school's style
     in favor of quieter Zen-inspired ink paintings. His success led to important commissions for Toyotomi Hideyoshi, helping establish him as one of the most important artists of the 
     16th century. Despite professional success and influence, Tōhaku experienced personal tragedy later in life, including the death of his son, but he continued painting 
     until his death in Kyoto in 1610.
  "
  details="
    Created during the Momoyama period in the late 16th century,
    Pine Trees is considered one of the greatest masterpieces of
    Japanese ink painting. Tōhaku uses negative space as atmosphere,
    allowing mist itself to become part of the composition. This painting is his most well known and is currently housed in the Tokyo National Museum.
  "
  image="/images/pine-trees.png"
/>


      {/* CHAPTER 1 */}
      <ArtSection
        title="Buddhism"
        art_title="Portrait of Takeda Shingen"
        subtitle="Early Life"
        description="
         Hasegawa Tōhaku was born in 1539 in Nanao, a town on Japan’s Noto Peninsula, during a time of political instability and constant warfare in Japan. 
         Little is known about his childhood, but he likely grew up in a family connected to local artisan or samurai culture, which exposed him early to religious art and traditional 
         painting techniques. Before becoming famous in Kyoto, Tōhaku worked primarily as a Buddhist painter, creating devotional images, portraits of monks, and temple artwork for 
         local religious communities. This early training deeply shaped his artistic style, teaching him precision, restraint, and the spiritual atmosphere that later became central 
         to his famous monochrome ink paintings. This is also when his alter ego, Hasegawa Nobuharu, is thought to have started.
        "
        details="Portrait of Takeda Shingen portrays Takeda Shingen as a calm and disciplined ruler rather than an aggressive warrior. Tōhaku uses muted colors, careful linework, and a 
        simple composition to emphasize Shingen’s authority, wisdom, and inner strength. The portrait also reflects Tōhaku’s Buddhist training through its restraint, balance, and quiet 
        spiritual atmosphere."
        image="/images/early-style.png"
      />
      
{/* CHAPTER 2 */}
<ArtSection
  title="Kanō School Vs. Tōhaku"
  art_title="Maple"
  subtitle="Schooling"
  description="
    After moving to Kyoto, Hasegawa Tōhaku entered the artistic world dominated by the Kanō school, led by painters such as Kanō Eitoku. While he learned from their large, colorful, 
    and decorative style, Tōhaku eventually rejected it in favor of simpler monochrome ink paintings inspired by Zen Buddhism and Chinese art traditions. His growing success allowed 
    him to establish the Hasegawa school, where he taught his own artistic philosophy centered on atmosphere, restraint, and spirituality rather than pure luxury and power. The school 
    continued after his death through his students and descendants, helping preserve his influence within Japanese art history.
  "
  details="
  
Maple showcases Hasegawa Tōhaku’s ability to combine detailed natural imagery with a calm, atmospheric mood. The painting focuses on the twisting branches and vibrant leaves of a maple 
tree, using delicate brushwork and subtle contrasts to create a sense of movement and seasonal beauty. While the work still reflects Tōhaku’s Zen-inspired simplicity and use of open 
space, its decorative elegance, bold composition, and attention to rich natural forms show influence from the style of the Kanō school.
  "
  image="/images/maple-tree.png"
/>

    {/* CHAPTER 3 */}
      <ArtSection
        title="Under Toyotomi Hideyoshi"
        art_title="Cranes in Bamboo Grove"
        subtitle="Acclaim"
        description="
          As Hasegawa Tōhaku grew in fame, he gained the attention of the powerful ruler Toyotomi Hideyoshi, who became one of his most important patrons during the late 1500s. 
          Hideyoshi commissioned Tōhaku to create paintings and decorative works for temples and elite spaces, allowing him to compete directly with the dominant Kanō school for major 
          artistic projects. During this period, Tōhaku produced some of his most famous works, including serene monochrome landscapes like Pine Trees and Cranes in Bamboo Grove 
          (right), which contrasted sharply with the bright gold and lavish style favored by many court painters.
        "
        details="Cranes in Bamboo Grove represents a culmination of everything Hasegawa Tōhaku learned throughout his career. The painting combines the precise brushwork and restraint 
        from his early Buddhist training with the large-scale elegance and compositional confidence he developed later in Kyoto. The detailed cranes, flowing bamboo, and careful use of 
        open space create both realism and atmosphere, balancing strength with quiet beauty. Through this harmony of technique, symbolism, and mood, the work demonstrates Tōhaku’s 
        fully matured artistic style similarly to Pine Trees which was made in close proximity to this."
        image="/images/heron.png"
      />


      {/* OUTRO */}
      <section
        className="
          relative
          min-h-screen
          bg-[#1A1A1A]
          text-white
          flex
          items-center
          justify-center
          px-8
          lg:px-24
        "
      >
        <MistReveal>
          <div className="max-w-3xl text-center">
            <p className="uppercase tracking-[0.35em] text-sm text-[#D4AF37] mb-6">
              Conclusion
            </p>

            <h2 className="font-serif text-5xl lg:text-7xl mb-10">
              Silence as Art
            </h2>

            <p className="text-lg lg:text-xl leading-relaxed text-neutral-300">
I chose to do my project on Hasegawa Tōhaku for this course due to my personal love for art and the having prior knowledge of the artist. Learning more about him showed the lasting impact his work has had on artists throughout history. Tōhaku’s paintings stand out for 
their balance of simplicity, atmosphere, and emotion, showing how powerful art can be without being overly complicated. His ability to develop his own style while learning from 
different artistic traditions is especially inspiring, and his works continue to influence modern artists today through their beauty and timelessness like Higashiyama Kaii. Thank you for listening!
            </p>
          </div>
        </MistReveal>
      </section>
    </main>
  );
}