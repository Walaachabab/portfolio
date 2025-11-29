import data from "@/data/Data";
import Image from "next/image";

export default function Projects() {
  return (
    <div>
      <div className="grid grid-cols-1 lg:grid-cols-2 justify-center items-center gap-5 p-8">
        {data.map((i, idx) => (
          <div 
            key={idx}
            className="bg-[rgba(224,224,224,0.527)] flex lg:flex-row flex-col justify-between items-center gap-5 lg:h-[300px] h-auto rounded-md shadow-[0_3px_6px_rgba(0,0,0,0.16),0_3px_6px_rgba(0,0,0,0.23)] p-5"
          >
       <div className="w-[200px] h-[150px] rounded-md relative">
       <Image 
         src={i.img} 
         alt={i.name} 
         width={400} 
         height={300}
         className="w-[200px] h-[150px] rounded-md object-cover"
       />
       </div>
        <div className="flex flex-col justify-start items-start">
        <span className="text-2xl font-medium text-[rgba(54,54,54,0.856)]">{i.name}</span>
        <p>{i.description}</p>
        <a 
          href={i.link} 
          target="_blank" 
          rel="noopener noreferrer"
          className="text-black block bg-[rgb(253,196,53)] text-xl w-[150px] text-center p-1 rounded-md"
        >
          Source Code
        </a>
        </div>
        </div>
        ))}
      </div>
    </div>
  );
}
