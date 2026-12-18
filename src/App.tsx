
import { useMemo, useState } from "react";
import {
  GraduationCap, Search, BookOpen, Briefcase,
  Compass, ArrowRight, Star, Menu, X, Target,
  Heart
} from "lucide-react";

type Course = {
  name: string;
  level: string;
  duration: string;
  description: string;
  subjects: string;
  careers: string;
  interests: string[];
  eligibility: string;
};

const courses: Course[] = [
  {
    name: "MPC",
    level: "After 10th",
    duration: "2 Years",
    description: "Mathematics, Physics and Chemistry. Suitable for students interested in science, mathematics and technology.",
    subjects: "Mathematics, Physics, Chemistry",
    careers: "Engineering, Architecture, Research, Defence",
    interests: ["Technology", "Mathematics", "Science"],
    eligibility: "Completion of 10th class."
  },
  {
    name: "BiPC",
    level: "After 10th",
    duration: "2 Years",
    description: "Biology, Physics and Chemistry. Suitable for students interested in healthcare and life sciences.",
    subjects: "Biology, Physics, Chemistry",
    careers: "Medicine, Nursing, Pharmacy, Agriculture",
    interests: ["Healthcare", "Biology", "Science"],
    eligibility: "Completion of 10th class."
  },
  {
    name: "MEC",
    level: "After 10th",
    duration: "2 Years",
    description: "Mathematics, Economics and Commerce. Suitable for business and finance interests.",
    subjects: "Mathematics, Economics, Commerce",
    careers: "Banking, Finance, Accounting, Business",
    interests: ["Business", "Mathematics", "Finance"],
    eligibility: "Completion of 10th class."
  },
  {
    name: "CEC",
    level: "After 10th",
    duration: "2 Years",
    description: "Commerce, Economics and Civics. Introduces students to business and society.",
    subjects: "Commerce, Economics, Civics",
    careers: "Banking, Law, Management, Administration",
    interests: ["Business", "Government", "Social Service"],
    eligibility: "Completion of 10th class."
  },
  {
    name: "HEC",
    level: "After 10th",
    duration: "2 Years",
    description: "History, Economics and Civics. Helps students understand society and government.",
    subjects: "History, Economics, Civics",
    careers: "Teaching, Law, Journalism, Civil Services",
    interests: ["History", "Government", "Social Service"],
    eligibility: "Completion of 10th class."
  },
  {
    name: "Polytechnic Diploma",
    level: "After 10th",
    duration: "3 Years",
    description: "Technical diploma with practical engineering and technology knowledge.",
    subjects: "Depends on specialization",
    careers: "Technician, Junior Engineer, Technical Assistant",
    interests: ["Technology", "Engineering", "Practical Work"],
    eligibility: "10th class; admission rules vary."
  },
  {
    name: "ITI",
    level: "After 10th",
    duration: "1–2 Years",
    description: "Industrial Training Institute provides practical and job-oriented technical training.",
    subjects: "Depends on trade",
    careers: "Electrician, Mechanic, Technician",
    interests: ["Practical Work", "Technology"],
    eligibility: "Depends on selected trade."
  },
  {
    name: "Vocational Courses",
    level: "After 10th",
    duration: "Varies",
    description: "Skill-based education in computer applications, agriculture and other fields.",
    subjects: "Depends on specialization",
    careers: "Skilled Professional, Technician, Self-employment",
    interests: ["Practical Work", "Business", "Technology"],
    eligibility: "Varies by course."
  },
  {
    name: "B.Tech / B.E.",
    level: "After Inter",
    duration: "4 Years",
    description: "Engineering degree covering Computer Science, Electronics, Mechanical and Civil Engineering.",
    subjects: "Depends on engineering branch",
    careers: "Software Engineer, Developer, Engineer",
    interests: ["Technology", "Mathematics", "Engineering"],
    eligibility: "Relevant subjects and entrance/admission requirements."
  },
  {
    name: "MBBS",
    level: "After Inter",
    duration: "5.5 Years",
    description: "Medical degree for students interested in diagnosing and treating patients.",
    subjects: "Medical sciences and clinical training",
    careers: "Doctor, Medical Practitioner",
    interests: ["Healthcare", "Biology", "Helping People"],
    eligibility: "Required science subjects and NEET-UG qualification."
  },
  {
    name: "B.Sc.",
    level: "After Inter",
    duration: "3–4 Years",
    description: "Science degree with specializations such as Computer Science, Mathematics, Physics and Biology.",
    subjects: "Depends on specialization",
    careers: "Analyst, Research Assistant, IT Professional",
    interests: ["Science", "Technology", "Mathematics"],
    eligibility: "Relevant subjects as specified by the institution."
  },
  {
    name: "BCA",
    level: "After Inter",
    duration: "3–4 Years",
    description: "Computer Applications degree covering programming, databases and software development.",
    subjects: "Programming, DBMS, Computer Networks",
    careers: "Software Developer, Web Developer, IT Support",
    interests: ["Technology", "Computers", "Problem Solving"],
    eligibility: "Intermediate; subject and marks requirements vary."
  },
  {
    name: "B.Com.",
    level: "After Inter",
    duration: "3–4 Years",
    description: "Commerce degree covering accounting, taxation, business and finance.",
    subjects: "Accounting, Finance, Business Studies",
    careers: "Accountant, Banking Professional, Tax Assistant",
    interests: ["Business", "Finance", "Mathematics"],
    eligibility: "Intermediate; check institution requirements."
  },
  {
    name: "BBA",
    level: "After Inter",
    duration: "3–4 Years",
    description: "Business Administration degree covering management, marketing and entrepreneurship.",
    subjects: "Management, Marketing, Finance",
    careers: "Business Executive, HR Executive, Manager",
    interests: ["Business", "Communication", "Leadership"],
    eligibility: "Intermediate; institution-specific requirements."
  },
  {
    name: "BA",
    level: "After Inter",
    duration: "3–4 Years",
    description: "Arts degree with subjects such as History, Economics, Political Science and English.",
    subjects: "Depends on specialization",
    careers: "Teacher, Writer, Civil Services Aspirant",
    interests: ["History", "Government", "Communication"],
    eligibility: "Intermediate; subject requirements vary."
  },
  {
    name: "B.Pharm",
    level: "After Inter",
    duration: "4 Years",
    description: "Pharmacy degree focusing on medicines and pharmaceutical science.",
    subjects: "Pharmaceutical Chemistry, Pharmacology",
    careers: "Pharmacist, Quality Analyst, Pharma Professional",
    interests: ["Healthcare", "Science", "Chemistry"],
    eligibility: "Required science subjects and applicable admission rules."
  },
  {
    name: "B.Sc. Agriculture",
    level: "After Inter",
    duration: "4 Years",
    description: "Studies crop production, soil science and agricultural technology.",
    subjects: "Agronomy, Soil Science, Plant Science",
    careers: "Agriculture Officer, Agronomist, Researcher",
    interests: ["Agriculture", "Science", "Nature"],
    eligibility: "Required subjects and admission rules vary."
  },
  {
    name: "Integrated Law",
    level: "After Inter",
    duration: "5 Years",
    description: "Combines undergraduate education with legal studies.",
    subjects: "Constitutional Law, Legal Studies",
    careers: "Lawyer, Legal Advisor, Legal Researcher",
    interests: ["Law", "Communication", "Social Service"],
    eligibility: "Intermediate and applicable entrance/admission requirements."
  },
  {
    name: "B.Des.",
    level: "After Inter",
    duration: "4 Years",
    description: "Design degree covering creativity, visual communication and product design.",
    subjects: "Design, Drawing, Visual Communication",
    careers: "Graphic Designer, UI/UX Designer, Product Designer",
    interests: ["Creativity", "Art", "Technology"],
    eligibility: "Intermediate; portfolio or entrance requirements may apply."
  },
  {
    name: "Hotel Management",
    level: "After Inter",
    duration: "3–4 Years",
    description: "Hospitality education covering hotel operations and food services.",
    subjects: "Hospitality, Food Production, Management",
    careers: "Hotel Manager, Chef, Event Executive",
    interests: ["Communication", "Business", "Helping People"],
    eligibility: "Intermediate; varies by institution."
  }
];

const interestOptions = [
  "Technology", "Computers", "Healthcare", "Biology",
  "Business", "Finance", "Mathematics", "Science",
  "Engineering", "Creativity", "Art", "Communication",
  "Government", "Social Service", "Agriculture",
  "Nature", "Practical Work", "Helping People",
  "Problem Solving", "Leadership", "Law", "History",
  "Chemistry"
];

export default function App() {
  const [page, setPage] = useState("home");
  const [level, setLevel] = useState("All");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<string[]>([]);
  const [goal, setGoal] = useState("");
  const [detail, setDetail] = useState<Course | null>(null);
  const [mobileMenu, setMobileMenu] = useState(false);

  const visibleCourses = useMemo(() => courses.filter(c =>
    (level === "All" || c.level === level) &&
    `${c.name} ${c.description} ${c.careers} ${c.subjects}`
      .toLowerCase().includes(search.toLowerCase())
  ), [level, search]);

  const recommendations = useMemo(() =>
    courses.map(course => ({
      course,
      score: course.interests.filter(i => selected.includes(i)).length
    }))
    .filter(item => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 8),
  [selected]);

  const go = (p: string) => {
    setPage(p);
    setDetail(null);
    setMobileMenu(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const currentCourses = visibleCourses.filter(c =>
    c.level === (page === "after10" ? "After 10th" : "After Inter")
  );

  const navItems = [
    ["home", "Home"],
    ["after10", "After 10th"],
    ["afterinter", "After Intermediate"],
    ["finder", "Find My Course"]
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      <header className="bg-white sticky top-0 z-40 shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-5 py-4 flex justify-between items-center">
          <button onClick={() => go("home")}
            className="flex items-center gap-2 text-2xl font-bold text-blue-700">
            <GraduationCap size={34}/> EduGuide
          </button>

          <nav className="hidden md:flex items-center gap-7">
            {navItems.map(([id, label]) => (
              <button key={id} onClick={() => go(id)}
                className={`font-medium transition hover:text-blue-700 ${
                  page === id ? "text-blue-700" : "text-slate-600"
                }`}>
                {label}
              </button>
            ))}
          </nav>

          <button className="md:hidden" onClick={() => setMobileMenu(!mobileMenu)}>
            {mobileMenu ? <X/> : <Menu/>}
          </button>
        </div>

        {mobileMenu && (
          <div className="md:hidden border-t bg-white p-5 grid gap-5">
            {navItems.map(([id, label]) => (
              <button key={id} onClick={() => go(id)} className="text-left">
                {label}
              </button>
            ))}
          </div>
        )}
      </header>

      {page === "home" && (
        <main>
          <section className="bg-gradient-to-br from-blue-950 via-blue-800 to-indigo-700 text-white">
            <div className="max-w-7xl mx-auto px-6 py-24 md:py-32">
              <p className="text-blue-200 font-semibold tracking-widest mb-5">
                YOUR FUTURE STARTS HERE
              </p>
              <h1 className="text-4xl md:text-6xl font-bold max-w-3xl leading-tight">
                Confused About Your Future? Find Your Right Path.
              </h1>
              <p className="mt-7 text-lg text-blue-100 max-w-2xl leading-8">
                Explore educational opportunities after 10th and Intermediate.
                Discover courses that match your interests, skills and dreams.
              </p>
              <div className="flex flex-wrap gap-4 mt-9">
                <button onClick={() => go("after10")}
                  className="bg-white text-blue-900 px-7 py-3 rounded-xl font-bold hover:bg-blue-50">
                  Explore Courses <ArrowRight className="inline ml-2" size={18}/>
                </button>
                <button onClick={() => go("finder")}
                  className="border border-white px-7 py-3 rounded-xl font-semibold hover:bg-white/10">
                  Find My Course
                </button>
              </div>
            </div>
          </section>

          <section className="max-w-7xl mx-auto px-6 py-16">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold">Explore Education Options</h2>
              <p className="text-slate-500 mt-3">
                Every student has a different dream. Discover your opportunities.
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-7">
              <button onClick={() => go("after10")}
                className="text-left bg-white rounded-2xl p-9 shadow-sm border hover:shadow-xl transition">
                <BookOpen size={45} className="text-blue-600 mb-5"/>
                <h3 className="text-2xl font-bold">After 10th</h3>
                <p className="text-slate-500 mt-3 leading-7">
                  Explore Intermediate groups, Polytechnic, ITI and vocational courses.
                </p>
                <span className="text-blue-700 font-semibold inline-block mt-6">
                  Explore Now <ArrowRight className="inline" size={17}/>
                </span>
              </button>

              <button onClick={() => go("afterinter")}
                className="text-left bg-white rounded-2xl p-9 shadow-sm border hover:shadow-xl transition">
                <GraduationCap size={45} className="text-indigo-600 mb-5"/>
                <h3 className="text-2xl font-bold">After Intermediate</h3>
                <p className="text-slate-500 mt-3 leading-7">
                  Explore Degree, Engineering, Medical and professional courses.
                </p>
                <span className="text-indigo-700 font-semibold inline-block mt-6">
                  Explore Now <ArrowRight className="inline" size={17}/>
                </span>
              </button>
            </div>
          </section>

          <section className="bg-blue-50 py-16">
            <div className="max-w-5xl mx-auto px-6 text-center">
              <Compass size={45} className="mx-auto text-blue-700"/>
              <h2 className="text-3xl font-bold mt-5">Not Sure Which Course to Choose?</h2>
              <p className="text-slate-600 mt-4">
                Answer a few simple questions about your interests and goals.
              </p>
              <button onClick={() => go("finder")}
                className="mt-7 bg-blue-700 text-white px-8 py-3 rounded-xl font-semibold hover:bg-blue-800">
                Start Course Finder
              </button>
            </div>
          </section>

          <section className="max-w-7xl mx-auto px-6 py-16">
            <h2 className="text-3xl font-bold text-center mb-10">
              Why Choose EduGuide?
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {icon:BookOpen,title:"Course Information",desc:"Understand different courses in simple language."},
                {icon:Target,title:"Interest Matching",desc:"Explore courses based on your interests."},
                {icon:Briefcase,title:"Career Guidance",desc:"Learn about possible career opportunities."},
                {icon:Heart,title:"Better Decisions",desc:"Make informed educational decisions."}
              ].map(item => (
                <div key={item.title} className="bg-white border rounded-2xl p-6 text-center">
                  <item.icon size={36} className="mx-auto text-blue-600"/>
                  <h3 className="font-bold mt-4">{item.title}</h3>
                  <p className="text-sm text-slate-500 mt-2">{item.desc}</p>
                </div>
              ))}
            </div>
          </section>
        </main>
      )}

      {(page === "after10" || page === "afterinter") && (
        <main className="max-w-7xl mx-auto px-6 py-12">
          <h1 className="text-3xl md:text-4xl font-bold">
            Courses {page === "after10" ? "After 10th" : "After Intermediate"}
          </h1>
          <p className="text-slate-500 mt-3 mb-8">
            Explore course details, subjects, eligibility and career opportunities.
          </p>

          <div className="flex flex-col md:flex-row gap-4 mb-9">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-3.5 text-slate-400" size={20}/>
              <input value={search} onChange={e => setSearch(e.target.value)}
                placeholder="Search for a course or career..."
                className="w-full bg-white border rounded-xl py-3 pl-11 pr-4 outline-blue-500"/>
            </div>
            <select value={level} onChange={e => setLevel(e.target.value)}
              className="border bg-white rounded-xl px-4 py-3">
              <option value="All">All levels</option>
              <option value="After 10th">After 10th</option>
              <option value="After Inter">After Intermediate</option>
            </select>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {currentCourses.map(course => (
              <article key={course.name}
                className="bg-white rounded-2xl border p-6 shadow-sm flex flex-col hover:shadow-lg transition">
                <span className="text-xs font-bold text-blue-700 bg-blue-50 px-3 py-1 rounded-full w-fit">
                  {course.level}
                </span>
                <h2 className="text-xl font-bold mt-4">{course.name}</h2>
                <p className="text-sm text-blue-600 mt-2">{course.duration}</p>
                <p className="text-slate-600 mt-4 text-sm leading-6 flex-1">
                  {course.description}
                </p>
                <button onClick={() => setDetail(course)}
                  className="mt-6 text-blue-700 font-semibold text-left">
                  View Details <ArrowRight className="inline" size={17}/>
                </button>
              </article>
            ))}
          </div>

          {currentCourses.length === 0 && (
            <p className="text-center py-16 text-slate-500">
              No courses found. Try a different search.
            </p>
          )}
        </main>
      )}

      {page === "finder" && (
        <main className="max-w-5xl mx-auto px-6 py-12">
          <div className="text-center">
            <Target size={45} className="text-blue-700 mx-auto"/>
            <h1 className="text-3xl md:text-4xl font-bold mt-4">
              Find Your Right Course
            </h1>
            <p className="text-slate-500 mt-3">
              Select your interests and explore suitable educational paths.
            </p>
          </div>

          <section className="bg-white rounded-2xl border p-6 md:p-9 mt-9">
            <h2 className="text-xl font-bold">1. What are your interests?</h2>
            <p className="text-sm text-slate-500 mt-2">Select one or more interests.</p>
            <div className="flex flex-wrap gap-3 mt-5">
              {interestOptions.map(i => (
                <button key={i} onClick={() =>
                  setSelected(old => old.includes(i)
                    ? old.filter(x => x !== i)
                    : [...old, i])
                }
                  className={`rounded-full px-4 py-2 border text-sm transition ${
                    selected.includes(i)
                      ? "bg-blue-700 text-white border-blue-700"
                      : "bg-white hover:border-blue-500"
                  }`}>
                  {i}
                </button>
              ))}
            </div>

            <h2 className="text-xl font-bold mt-9">2. What is your future goal?</h2>
            <select value={goal} onChange={e => setGoal(e.target.value)}
              className="w-full border rounded-xl p-3 mt-4">
              <option value="">Select your career goal</option>
              <option>Government Job</option>
              <option>Private Job</option>
              <option>Start a Business</option>
              <option>Higher Studies</option>
              <option>Professional Career</option>
              <option>Not Yet Decided</option>
            </select>

            <button onClick={() =>
              document.getElementById("results")?.scrollIntoView({behavior:"smooth"})
            } disabled={selected.length === 0}
              className="mt-7 bg-blue-700 text-white px-7 py-3 rounded-xl disabled:opacity-40">
              Get My Suggestions
            </button>
          </section>

          <section id="results" className="mt-12 scroll-mt-24">
            <h2 className="text-2xl font-bold">Your Suggested Courses</h2>
            {selected.length === 0 ? (
              <p className="text-slate-500 mt-4">
                Select your interests to see course suggestions.
              </p>
            ) : recommendations.length === 0 ? (
              <p className="text-slate-500 mt-4">
                No direct matches found. Try selecting more interests.
              </p>
            ) : (
              <>
                <p className="text-slate-500 mt-2">
                  Based on your selected interests
                  {goal ? ` and goal: ${goal}` : ""}.
                </p>
                <div className="grid md:grid-cols-2 gap-5 mt-6">
                  {recommendations.map(({course, score}) => (
                    <article key={course.name} className="bg-white border rounded-xl p-6">
                      <div className="flex justify-between">
                        <h3 className="text-xl font-bold">{course.name}</h3>
                        <Star className="text-amber-500"/>
                      </div>
                      <p className="text-sm text-blue-700 mt-2">
                        {score} matching interest(s)
                      </p>
                      <p className="text-sm text-slate-600 mt-3">
                        {course.description}
                      </p>
                      <p className="text-sm mt-3">
                        <strong>Career options:</strong> {course.careers}
                      </p>
                      <button onClick={() => setDetail(course)}
                        className="text-blue-700 font-semibold mt-4">
                        Know More <ArrowRight className="inline" size={16}/>
                      </button>
                    </article>
                  ))}
                </div>
                <p className="text-xs text-slate-500 mt-6">
                  These are interest-based suggestions, not guaranteed career recommendations.
                  Consider eligibility, academic performance, aptitude and personal preferences.
                </p>
              </>
            )}
          </section>
        </main>
      )}

      {detail && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
          onClick={() => setDetail(null)}>
          <div className="bg-white rounded-2xl max-w-lg w-full p-7 shadow-xl"
            onClick={e => e.stopPropagation()}>
            <div className="flex justify-between items-start">
              <h2 className="text-2xl font-bold">{detail.name}</h2>
              <button onClick={() => setDetail(null)}><X/></button>
            </div>
            <p className="text-blue-700 mt-2">{detail.duration}</p>
            <p className="mt-5 leading-7">{detail.description}</p>
            <h3 className="font-bold mt-5">Subjects</h3>
            <p className="text-slate-600 mt-1">{detail.subjects}</p>
            <h3 className="font-bold mt-5">Eligibility</h3>
            <p className="text-slate-600 mt-1">{detail.eligibility}</p>
            <h3 className="font-bold mt-5">Career Opportunities</h3>
            <p className="text-slate-600 mt-1">{detail.careers}</p>
            <button onClick={() => setDetail(null)}
              className="w-full mt-7 bg-blue-700 text-white py-3 rounded-xl">
              Close
            </button>
          </div>
        </div>
      )}

      <footer className="bg-slate-950 text-white mt-16 py-12">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <GraduationCap size={40} className="mx-auto"/>
          <h2 className="text-2xl font-bold mt-3">EduGuide</h2>
          <p className="text-slate-400 mt-3">
            Explore. Learn. Choose Your Future.
          </p>
          <p className="text-slate-500 text-sm mt-7">
            Educational Career Guidance Project | 2026
          </p>
        </div>
      </footer>
    </div>
  );
}
