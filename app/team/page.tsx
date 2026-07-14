import Image from "next/image";

const teamA = [
    "Sayeed Hossain",
    "Ana Haridevara",
    "Andrew Park",
    "Adam Mah",
    "Adam Khurshid",
    "Adil Ahnaf",
    "Qiyue(Bella) Yao",
    "Cloris Pan",
    "Shanum Choudhury",
    "Viktor Garrity",
    "Ethan Tseng",
    "Caleb Wu",
    "Morgan Agosta",
    "Ana Huang",
    "Raisha Digorna"
]

export default function Team() {
  return (
    <main>
      <h1>Meet Our A Team</h1>
      <ul>
        {teamA.map((member) => (
            <p key={member}>{member}</p>
        ))}
      </ul>

      <Image
        src="/images/Healthy18.jpg"
        alt="meme"
        width={800}
        height={500}
      />
    </main>
  );
}