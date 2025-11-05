import profilAbout from "../assets/profilAbout.png";
import LogoIG from "../assets/Logoig.png";
import LogoGithub from "../assets/LogoGithub.png";

const About = () => {
  return (
    <div className="max-w-4xl mx-auto mt-10 space-y-6">
      {/* Header Section */}
      <div className="bg-white shadow-md rounded-xl p-6 text-center max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold text-blue-700">
          Hi, my name is Timo
        </h1>
      </div>

      {/* Biodata Card */}
      <div className="bg-white shadow-lg rounded-2xl p-8 flex flex-col md:flex-row items-center gap-8">
        <img
          src={profilAbout}
          alt="Profile"
          className="w-40 h-40 rounded-xl object-cover shadow-md"
        />

        <div className="text-gray-700 text-lg space-y-2">
          <p>
            <span className="font-semibold">Name:</span> Timo Baware Meres
          </p>
          <p>
            <span className="font-semibold">Nim:</span> 105022310062
          </p>
          <p>
            <span className="font-semibold">Faculty:</span> Computer Science
          </p>
          <p>
            <span className="font-semibold">Major:</span> Informatika
          </p>
          <p>
            <span className="font-semibold">Hobbies:</span> Playing piano &
            basketball
          </p>
          <p>
            <span className="font-semibold">Status:</span> Computer Science
            Student & Developer
          </p>
        </div>
      </div>

      {/* Social Media Card */}
      <div className="bg-white shadow-md rounded-xl p-6 text-center max-w-xl mx-auto">
        <h2 className="text-2xl font-semibold text-blue-700 mb-4">
          Social Media
        </h2>

        <div className="flex justify-center gap-10">
          {/* Instagram */}
          <a
            href="https://www.instagram.com/thimo_kyre/"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-transform duration-200 hover:scale-110"
          >
            <img src={LogoIG} alt="Instagram" className="w-14 cursor-pointer" />
          </a>

          {/* GitHub */}
          <a
            href="https://github.com/thimomeres11"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-transform duration-200 hover:scale-110"
          >
            <img
              src={LogoGithub}
              alt="GitHub"
              className="w-14 cursor-pointer"
            />
          </a>
        </div>
      </div>
    </div>
  );
};

export default About;
