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

      <button command="show-modal" commandFor="team-dialog"
      className="border-2 border-gray-400 bg-gray-100 hover:bg-gray-200 text-gray-800 font-medium px-4 py-2 rounded-lg shadow-sm transition-all">
        More information
      </button>

      <dialog id="team-dialog">
        <p>We can show everyone's favorite event, favorite scioly-memory here!</p>
        <button commandFor="team-dialog" command="close">Close</button>
      </dialog>
    </main>
  );
}