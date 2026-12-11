import { IMAGES } from "@/lib/images";
import type { Lang } from "@/lib/i18n/config";
import type { MsgKey } from "@/lib/i18n/dict";

export type Category = "ppf" | "window" | "wrap" | "care" | "service";
export type Block = { h?: string; p: string };

export type Article = {
  slug: string;
  category: Category;
  title: { en: string; id: string };
  excerpt: { en: string; id: string };
  body: { en: Block[]; id: Block[] };
};

export const CAT_KEY: Record<Category, MsgKey> = {
  ppf: "blog.cat.ppf",
  window: "blog.cat.window",
  wrap: "blog.cat.wrap",
  care: "blog.cat.care",
  service: "blog.cat.service",
};

export const CAT_IMAGE: Record<Category, string> = {
  ppf: IMAGES.ppf,
  window: IMAGES.windowFilm,
  wrap: IMAGES.wrappingPet,
  care: IMAGES.hero,
  service: IMAGES.homeService,
};

export function readMinutes(a: Article, lang: Lang) {
  const words = a.body[lang].map((b) => `${b.h ?? ""} ${b.p}`).join(" ").split(/\s+/).length;
  return Math.max(1, Math.ceil(words / 200));
}

export const getArticle = (slug: string) => ARTICLES.find((a) => a.slug === slug);

// TODO: owner must read and approve every article before launch (esp. care & home service).
export const ARTICLES: Article[] = [
  {
    slug: "is-ppf-worth-it",
    category: "ppf",
    title: { en: "Is Paint Protection Film really worth it?", id: "Apakah Paint Protection Film benar-benar sepadan?" },
    excerpt: {
      en: "A calm look at what PPF does, what it doesn't, and who benefits most.",
      id: "Tinjauan tenang tentang apa yang bisa dan tidak bisa dilakukan PPF, dan siapa yang paling diuntungkan.",
    },
    body: {
      en: [
        { p: "Paint Protection Film is a clear layer applied over your car's paint. It takes the small, constant damage of daily driving, such as light scratches, flying gravel and weather, so the paint underneath doesn't have to." },
        { h: "What it does well", p: "It cushions impacts from small stones, hides the fine marks that build up over time and keeps the original finish looking fresh. Films with self-healing properties can also recover from light marks when warmed by the sun." },
        { h: "What it can't do", p: "No film makes a car immune to damage. A hard impact or a deep scratch can still get through, which is why thickness and a careful installation matter." },
        { h: "Who benefits most", p: "Owners of new or high-value cars, people who drive long distances or on rough roads, and anyone who wants their paint to look the same years from now. If your car stays in a garage and rarely goes out, the benefit is smaller, and we're happy to say so." },
      ],
      id: [
        { p: "Paint Protection Film adalah lapisan bening yang dipasang di atas cat mobil. Film ini menerima kerusakan kecil yang terjadi terus-menerus saat berkendara, seperti goresan halus, kerikil, dan cuaca, sehingga cat di bawahnya tidak perlu menanggungnya." },
        { h: "Yang dilakukan dengan baik", p: "Film meredam benturan batu kecil, menyamarkan goresan halus yang menumpuk seiring waktu, dan menjaga tampilan asli cat tetap segar. Film dengan sifat self-healing juga dapat memulihkan goresan ringan saat terkena panas matahari." },
        { h: "Yang tidak bisa dilakukannya", p: "Tidak ada film yang membuat mobil kebal kerusakan. Benturan keras atau goresan dalam masih bisa tembus, karena itu ketebalan dan ketelitian pemasangan sangat penting." },
        { h: "Siapa yang paling diuntungkan", p: "Pemilik mobil baru atau bernilai tinggi, pengemudi yang sering menempuh jarak jauh atau jalan kasar, dan siapa pun yang ingin catnya tetap sama bagusnya bertahun-tahun lagi. Jika mobil Anda selalu di garasi dan jarang keluar, manfaatnya lebih kecil, dan kami senang berterus terang soal itu." },
      ],
    },
  },
  {
    slug: "choosing-ppf-thickness",
    category: "ppf",
    title: { en: "How to choose the right PPF thickness", id: "Cara memilih ketebalan PPF yang tepat" },
    excerpt: {
      en: "7.5, 8.5 or 10 Mil? A simple way to match thickness to the way you drive.",
      id: "7.5, 8.5, atau 10 Mil? Cara sederhana mencocokkan ketebalan dengan cara Anda berkendara.",
    },
    body: {
      en: [
        { p: "Thickness is measured in mil, one thousandth of an inch. More mil means more material to absorb an impact, but the right choice depends on how and where you drive." },
        { h: "7.5 Mil: a balanced start", p: "A strong everyday choice for city and highway driving, with extra cushioning against road debris while staying flexible around body curves." },
        { h: "8.5 Mil: premium durability", p: "Our premium tier uses Estane with Instant Self-Healing, a good fit for new or high-value cars where you want near-maximum durability." },
        { h: "10 Mil: maximum protection", p: "Our thickest film, for collectors and owners who want the highest level of protection and clarity." },
        { p: "Not sure? Tell us how you use your car and we'll suggest a tier." },
      ],
      id: [
        { p: "Ketebalan diukur dalam mil, seperseribu inci. Semakin banyak mil, semakin banyak material untuk meredam benturan, tetapi pilihan terbaik bergantung pada cara dan tempat Anda berkendara." },
        { h: "7.5 Mil: awal yang seimbang", p: "Pilihan harian yang kuat untuk dalam kota maupun tol, dengan peredam ekstra terhadap serpihan jalan namun tetap lentur mengikuti lekuk bodi." },
        { h: "8.5 Mil: ketahanan premium", p: "Tier premium kami memakai Estane dengan Instant Self-Healing, cocok untuk mobil baru atau bernilai tinggi yang ingin ketahanan mendekati maksimal." },
        { h: "10 Mil: proteksi maksimal", p: "Film tertebal kami, untuk kolektor dan pemilik yang menginginkan proteksi dan kejernihan tertinggi." },
        { p: "Ragu? Ceritakan cara Anda memakai mobil, dan kami sarankan tier yang cocok." },
      ],
    },
  },
  {
    slug: "window-film-cooler-cabin",
    category: "window",
    title: { en: "Why window film keeps your cabin cooler", id: "Kenapa kaca film membuat kabin lebih sejuk" },
    excerpt: {
      en: "Heat, UV and glare explained, and what to look for when choosing a film.",
      id: "Panas, UV, dan silau dijelaskan, serta apa yang perlu diperhatikan saat memilih film.",
    },
    body: {
      en: [
        { p: "Much of the heat you feel in a parked car comes through the glass. Window film reduces how much of that energy gets in, so the cabin starts cooler and the AC doesn't have to work as hard." },
        { h: "Heat and UV are different things", p: "Infrared light carries heat, while ultraviolet light fades interiors and affects skin. A good film deals with both without turning your glass into a dark mirror." },
        { h: "Clarity matters", p: "Quality film keeps your view clear, day and night, without colour distortion. Cheap film often trades clarity for darkness." },
        { h: "Choosing a shade", p: "Pick the balance of comfort, privacy and look that suits you, and check local rules on how dark windows may be. Our team can guide you." },
      ],
      id: [
        { p: "Sebagian besar panas di mobil yang diparkir masuk lewat kaca. Kaca film mengurangi energi yang masuk itu, sehingga kabin mulai lebih sejuk dan AC tidak perlu bekerja sekeras biasanya." },
        { h: "Panas dan UV itu berbeda", p: "Sinar inframerah membawa panas, sedangkan sinar ultraviolet memudarkan interior dan memengaruhi kulit. Film yang baik menangani keduanya tanpa membuat kaca seperti cermin gelap." },
        { h: "Kejernihan itu penting", p: "Film berkualitas menjaga pandangan tetap jernih siang dan malam tanpa distorsi warna. Film murah sering mengorbankan kejernihan demi kegelapan." },
        { h: "Memilih tingkat gelap", p: "Pilih keseimbangan kenyamanan, privasi, dan tampilan yang Anda suka, dan periksa aturan setempat soal batas kegelapan kaca. Tim kami siap membantu." },
      ],
    },
  },
  {
    slug: "wrapping-pet-colour-change",
    category: "wrap",
    title: { en: "Wrapping PET: a new colour without repainting", id: "Wrapping PET: warna baru tanpa mengecat ulang" },
    excerpt: {
      en: "How a wrap changes your car's look while the original paint stays untouched.",
      id: "Bagaimana wrap mengubah tampilan mobil sementara cat asli tetap utuh.",
    },
    body: {
      en: [
        { p: "A wrap is a thin film applied over the paint, giving the car a new colour or finish without touching what's underneath." },
        { h: "Finish options", p: "Gloss, matte and satin each change how light plays across the body, so the same shape can feel sporty, understated or bold." },
        { h: "Reversible by design", p: "Because the wrap sits on top of the factory paint, it can be removed later and the car can return to its original look." },
        { h: "Where precision shows", p: "Edges, curves and door gaps are where a wrap succeeds or fails. Careful preparation and patient installation keep bubbles and visible seams away." },
      ],
      id: [
        { p: "Wrap adalah film tipis yang dipasang di atas cat, memberi warna atau finishing baru tanpa menyentuh apa yang ada di bawahnya." },
        { h: "Pilihan finishing", p: "Gloss, matte, dan satin masing-masing mengubah cara cahaya jatuh di bodi, sehingga bentuk yang sama bisa terasa sporty, kalem, atau berani." },
        { h: "Dapat dikembalikan", p: "Karena wrap berada di atas cat pabrik, ia bisa dilepas nanti dan mobil kembali ke tampilan semula." },
        { h: "Di mana presisi terlihat", p: "Tepi, lengkungan, dan sela pintu adalah tempat wrap berhasil atau gagal. Persiapan yang cermat dan pemasangan yang sabar menjauhkan gelembung dan sambungan yang terlihat." },
      ],
    },
  },
  {
    slug: "caring-after-installation",
    category: "care",
    title: { en: "Caring for your car after installation", id: "Merawat mobil setelah pemasangan" },
    excerpt: {
      en: "Simple habits that help your film look its best for longer.",
      id: "Kebiasaan sederhana agar film tetap tampil terbaik lebih lama.",
    },
    body: {
      en: [
        { p: "Once your film is on, a little care goes a long way. These are general habits; always follow the specific instructions our technicians give you after your installation." },
        { h: "Give the film time", p: "Right after installation the film is still settling. Avoid washing the car and anything that stresses the edges until our team says it's ready." },
        { h: "Wash gently", p: "Use a soft mitt, a pH-neutral shampoo and plenty of water. Avoid harsh chemicals, abrasive pads and high-pressure water aimed at the edges." },
        { h: "Shade helps", p: "Parking in shade or a garage when you can reduces sun and heat exposure, which helps any film last longer." },
        { h: "Come back if something looks off", p: "If you notice a lifted edge or a mark, tell us early. Small things are easier to fix." },
      ],
      id: [
        { p: "Setelah film terpasang, sedikit perawatan sangat berarti. Ini kebiasaan umum; selalu ikuti instruksi khusus dari teknisi kami setelah pemasangan." },
        { h: "Beri waktu pada film", p: "Tepat setelah pemasangan, film masih menyesuaikan diri. Hindari mencuci mobil dan hal yang menekan tepi film sampai tim kami menyatakan sudah siap." },
        { h: "Cuci dengan lembut", p: "Gunakan mitt lembut, sampo ber-pH netral, dan air yang banyak. Hindari bahan kimia keras, spons abrasif, dan semprotan air bertekanan tinggi ke arah tepi film." },
        { h: "Naungan membantu", p: "Parkir di tempat teduh atau garasi bila bisa mengurangi paparan matahari dan panas, sehingga film apa pun lebih awet." },
        { h: "Kembali bila ada yang janggal", p: "Jika Anda melihat tepi yang terangkat atau bekas goresan, kabari kami sejak dini. Masalah kecil lebih mudah diperbaiki." },
      ],
    },
  },
  {
    slug: "what-to-expect-home-service",
    category: "service",
    title: { en: "What to expect from a Home Service installation", id: "Apa yang bisa Anda harapkan dari Home Service" },
    excerpt: {
      en: "From the first message to the final handover, step by step.",
      id: "Dari pesan pertama sampai serah terima, langkah demi langkah.",
    },
    body: {
      en: [
        { p: "Home Service means our technicians come to you. Here's how it usually goes." },
        { h: "1. Consultation", p: "You tell us about your car and what you want protected, and we recommend a service and tier." },
        { h: "2. Scheduling", p: "We agree on a time and a place with enough space and shelter for the work to go well." },
        { h: "3. Installation", p: "Our technicians prepare the surface and install with the same precision as in a workshop." },
        { h: "4. Handover", p: "We inspect the result together, explain how to care for it, and your car is ready to drive." },
        { p: "Coverage depends on your area, so message us first to confirm." },
      ],
      id: [
        { p: "Home Service berarti teknisi kami datang ke tempat Anda. Berikut alur yang biasanya terjadi." },
        { h: "1. Konsultasi", p: "Anda menceritakan mobil dan apa yang ingin dilindungi, lalu kami menyarankan layanan dan tier." },
        { h: "2. Penjadwalan", p: "Kita sepakati waktu dan tempat yang cukup luas dan terlindung agar pekerjaan berjalan baik." },
        { h: "3. Instalasi", p: "Teknisi menyiapkan permukaan dan memasang dengan presisi yang sama seperti di workshop." },
        { h: "4. Serah terima", p: "Kita cek hasil bersama, kami jelaskan cara merawatnya, dan mobil siap dipakai." },
        { p: "Jangkauan tergantung area Anda, jadi kabari kami dulu untuk memastikan." },
      ],
    },
  },
];