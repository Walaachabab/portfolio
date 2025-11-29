import Image from "next/image";

export default function Home() {
  return (
    <div className="my-12 flex justify-center">
      <div className={`flex lg:justify-between justify-center lg:flex-row flex-col items-center gap-12
        md:flex-row md:p-5
        `}>
        <div className="min-w-[250px] max-w-[700px] p-5">
          <h1 className="font-semibold text-2xl leading-14">About Me</h1>
          <p className="text-lg tracking-wider leading-8">
            I am a Computer Science specialist with a strong academic background
            in computer programming and information systems. I have practical
            experience in the IT field, including data management using Excel,
            hardware maintenance, and providing software support. I am always
            eager to develop my skills and contribute effectively in a
            technologically advanced work environment.
          </p>
        </div>
        <div className="shrink-0 w-[180px] lg:w-[300px] h-[180px] lg:h-[300px] bg-[rgb(253,196,53)] rounded-full relative">
          <Image 
            src="/me.jpg" 
            alt="Walaa Alrashidi" 
            width={300} 
            height={300}
            className="absolute w-[180px] lg:w-[300px] h-[180px] lg:h-[300px] rounded-full object-cover"
          />
        </div>
      </div>
    </div>
  );
}
