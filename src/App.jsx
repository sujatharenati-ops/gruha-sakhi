import { useState, useEffect } from "react"
import { FaUtensils, FaHandSparkles, FaCut, FaBookOpen, FaCookieBite, FaHeart, FaPhoneAlt, FaWhatsapp } from "react-icons/fa"
import { supabase } from "./supabaseClient";
import "./App.css";

const green = "#064E3B", dark = "#043B2D", gold = "#B9975B", beige = "#FAF6EE", cream = "#F3EAD8"
const serif = "'Playfair Display', serif"
const btn = { background: green, color: "white", padding: "14px 28px", border: "none", borderRadius: "30px", fontWeight: "600", cursor: "pointer", fontSize: "15px", fontFamily: "Poppins" }
const input = { padding: "13px", width: "320px", maxWidth: "90vw", boxSizing: "border-box", margin: "8px auto", display: "block", borderRadius: "10px", border: "1px solid #D8CDB8", fontSize: "15px", fontFamily: "Poppins", background: "white" }
const label = { color: gold, letterSpacing: "3px", fontWeight: "600", fontSize: "13px" }
const heading = { fontFamily: serif, fontSize: "46px", color: green, margin: "14px 0 5px", fontWeight: "600" }
const link = { marginRight: "24px", color: "#1E293B", textDecoration: "none" }

function App() {
  const [page, setPage] = useState("home")
  const [name, setName] = useState("")
  const [mobile, setMobile] = useState("")
  const [skill, setSkill] = useState("")
  const [area, setArea] = useState("")
  const [loading, setLoading] = useState(false)
  const [book, setBook] = useState({ name: "", mobile: "", service: "Cooking", area: "", date: "" })
  const [services, setServices] = useState([])

  useEffect(() => {
    async function loadServices() {
      const { data, error } = await supabase
        .from("services")
        .select("*")
        .eq("is_active", true)
        .order("id")

      if (error) {
        alert("Services error: " + error.message)
        console.log(error)
        return
      }

      const images = {
        "Cooking": "/cooking.jpeg",
        "Sewing / Tailoring": "/tailoring.jpeg",
        "Tuitions": "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=600",
        "Music Vocal": "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=600",
        "Instrumental Music": "https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=600",
        "Business Setup Counselling": "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600",
        "Computers / AI for Everyone": "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600",
        "Events": "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=600",
        "Mehndi": "/mehndi.jpg",
        "Beauty": "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=600",
        "Snacks & Pickles": "/pickles.jpg"
      }
      const icons = {
        "Cooking": <FaUtensils key="1" />,
        "Sewing / Tailoring": <FaCut key="2" />,
        "Tuitions": <FaBookOpen key="3" />,
        "Music Vocal": <FaHeart key="4" />,
        "Instrumental Music": <FaHeart key="5" />,
        "Business Setup Counselling": <FaHeart key="6" />,
        "Computers / AI for Everyone": <FaBookOpen key="7" />,
        "Events": <FaHandSparkles key="8" />,
        "Mehndi": <FaHandSparkles key="9" />,
        "Beauty": <FaHandSparkles key="10" />,
        "Snacks & Pickles": <FaCookieBite key="11" />
      }

      setServices(data.map(s => [
        images[s.name] || "/cooking.jpeg",
        icons[s.name] || <FaHeart key={s.id} />,
        s.name,
        s.description || "",
        s.min_price == s.max_price
          ? "₹" + s.min_price + " onwards"
          : "₹" + s.min_price + " - ₹" + s.max_price + " /" + s.unit.replace("per ", "")
      ]))
    }

    loadServices()
  }, [])

  async function handleJoin() {
    if (!name || !mobile || !skill || !area) {
      alert("Please fill all details")
      return
    }
    setLoading(true)
    const { error } = await supabase
      .from("registrations")
      .insert([{
        full_name: name,
        phone: mobile,
        service_interest: skill,
        area: area,
        status: "new"
      }])
    setLoading(false)
    if (error) {
      alert("Error: " + error.message)
      console.log(error)
      return
    }
    alert("Welcome " + name + "! Registration successful. Gruha Sakhi will call you soon.")
    setName("")
    setMobile("")
    setSkill("")
    setArea("")
    setPage("home")
  }

  if (page === "earn") return (
    <div style={{ fontFamily: "Poppins", background: beige, minHeight: "100vh", textAlign: "center", padding: "55px 20px", color: "#334155" }}>
      <h1 style={{ color: green, fontFamily: serif, fontSize: "44px", marginBottom: "5px" }}>Join Gruha Sakhi</h1>
      <p style={{ color: gold, letterSpacing: "2px", fontSize: "13px", fontWeight: "600" }}>YOUR SKILL. YOUR HOME. YOUR INCOME.</p>
      <input placeholder="Your Name" value={name} onChange={e => setName(e.target.value)} style={input} />
      <input placeholder="Mobile Number" value={mobile} onChange={e => setMobile(e.target.value)} style={input} />
      <select value={skill} onChange={e => setSkill(e.target.value)} style={input}>
        <option value="">Select Your Skill</option>
        {services.map(s => <option key={s[2]} value={s[2]}>{s[2]}</option>)}
      </select>
      <input placeholder="Your Area / Colony" value={area} onChange={e => setArea(e.target.value)} style={input} />
      <button onClick={handleJoin} disabled={loading} style={{ ...btn, marginTop: "12px" }}>
        {loading ? "Submitting..." : "Register Free →"}
      </button><br />
      <button onClick={() => setPage("home")} style={{ marginTop: "16px", background: "none", border: "none", color: green, cursor: "pointer", fontFamily: "Poppins" }}>← Back to Home</button>
    </div>
  )

  if (page === "book") return (
    <div style={{ fontFamily: "Poppins", background: beige, minHeight: "100vh", textAlign: "center", padding: "55px 20px", color: "#334155" }}>
      <h1 style={{ color: green, fontFamily: serif, fontSize: "44px", marginBottom: "5px" }}>Book a Service</h1>
      <p style={{ color: gold, letterSpacing: "2px", fontSize: "13px", fontWeight: "600" }}>TRUSTED SAKHI, NEAR YOUR HOME</p>
      <input placeholder="Your Name" onChange={e => setBook({ ...book, name: e.target.value })} style={input} />
      <input placeholder="Mobile Number" onChange={e => setBook({ ...book, mobile: e.target.value })} style={input} />
      <select value={book.service} onChange={e => setBook({ ...book, service: e.target.value })} style={input}>
        {services.map(s => <option key={s[2]} value={s[2]}>{s[2]}</option>)}
      </select>
      <input placeholder="Your Area / Colony" onChange={e => setBook({ ...book, area: e.target.value })} style={input} />
      <input type="date" onChange={e => setBook({ ...book, date: e.target.value })} style={input} />
      <a href={"https://wa.me/919618908456?text=" + encodeURIComponent("Hello Gruha Sakhi, I want to book.\nName: " + book.name + "\nMobile: " + book.mobile + "\nService: " + book.service + "\nArea: " + book.area + "\nDate: " + book.date)} target="_blank" rel="noreferrer" style={{ ...btn, display: "inline-block", textDecoration: "none", marginTop: "12px", background: "#25D366" }}>
        Book on WhatsApp →
      </a><br />
      <button onClick={() => setPage("home")} style={{ marginTop: "16px", background: "none", border: "none", color: green, cursor: "pointer", fontFamily: "Poppins" }}>← Back to Home</button>
    </div>
  )

  return (
    <div style={{ fontFamily: "Poppins", color: "#334155", background: beige }}>
      <style>{`
        html, body { overflow-x: hidden !important; margin: 0 !important; }
        @media (max-width: 768px) {
          nav { flex-direction: column !important; gap: 10px !important; justify-content: center !important; text-align: center !important; padding: 16px 5% !important; }
          nav > div { width: 100% !important; text-align: center !important; }
          nav a { display: inline-block !important; margin: 4px 8px !important; font-size: 14px !important; }
          nav button { width: 90% !important; }
          h1 { font-size: 44px !important; line-height: 1.15 !important; }
          h2 { font-size: 32px !important; }
          section { padding-left: 6% !important; padding-right: 6% !important; }
          img { max-width: 100% !important; height: auto !important; }
          button { margin-bottom: 10px !important; }
        }
      `}</style>
      <nav style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "14px 5%", background: "#FFFDF8", position: "sticky", top: 0, zIndex: 10, boxShadow: "0 2px 14px rgba(6,78,59,0.1)" }}>
        <div>
          <b style={{ color: green, fontSize: "32px", fontFamily: serif }}>Gruha <span style={{ color: gold, fontStyle: "italic" }}>Sakhi</span></b>
          <div style={{ fontSize: "10px", letterSpacing: "3px", color: gold }}>A COMMUNITY FOR HOMEMAKERS</div>
        </div>
        <div style={{ fontWeight: "500", fontSize: "15px" }}>
          <a href="#" style={{ ...link, color: gold, borderBottom: "2px solid " + gold, paddingBottom: "5px" }}>Home</a>
          <a href="#about" style={link}>About Us</a>
          <a href="#services" style={link}>Our Services</a>
          <a href="#stories" style={link}>Stories</a>
          <a href="#how" style={link}>How It Works</a>
          <a href="#contact" style={{ color: "#1E293B", textDecoration: "none" }}>Contact</a>
        </div>
        <button onClick={() => setPage("earn")} style={btn}>Join Our Community →</button>
      </nav>

      <section style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "45px", padding: "55px 7%", background: "linear-gradient(135deg,#FFFDF8," + cream + ")" }}>
        <div style={{ flex: "1 1 420px" }}>
          <span style={{ border: "1px solid " + gold, color: green, padding: "8px 18px", borderRadius: "25px", fontSize: "12px", letterSpacing: "2px", fontWeight: "600" }}>TRUSTED SERVICES, RIGHT FROM YOUR COLONY</span>
          <h1 style={{ fontFamily: serif, fontSize: "64px", lineHeight: 1.08, margin: "24px 0 14px", fontWeight: "600", color: green }}>
            Your Skill.<br />Your Home.<br /><span style={{ color: gold, fontStyle: "italic" }}>Your Income.</span>
          </h1>
          <p style={{ fontSize: "17px", lineHeight: 1.7, maxWidth: "520px" }}>
            Turn your cooking, stitching, teaching and talent into weekly income, right from your home and your own colony. No investment. No travelling. Only respect and earning.
          </p>
          <button onClick={() => setPage("earn")} style={btn}>I Want to Earn →</button>
          <button onClick={() => setPage("book")} style={{ background: "transparent", color: green, padding: "13px 26px", border: "1px solid " + gold, borderRadius: "30px", fontWeight: "600", marginLeft: "12px", cursor: "pointer", fontFamily: "Poppins" }}>I Want to Book</button>
          <p style={{ marginTop: "24px" }}><span style={{ color: gold }}>★★★★★</span> <b>Verified Sakhis ✓ Fair Prices ✓ Pay by UPI ✓</b><br /><small>Rated by Customers, Across Telangana & AP</small></p>
        </div>
        <div style={{ flex: "1 1 450px", maxWidth: "680px" }}>
          <img src="/women.jpeg" alt="Group of women" style={{ width: "100%", height: "420px", objectFit: "cover", display: "block", borderRadius: "220px 220px 24px 24px", border: "4px solid " + gold, boxShadow: "0 18px 38px rgba(6,78,59,0.25)" }} />
        </div>
      </section>

      <section style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-around", gap: "20px", background: "#FFFDF8", padding: "26px 6%", borderTop: "1px solid " + cream, borderBottom: "1px solid " + cream }}>
        {[["₹500+", "Earn per day"], ["2-4 Hours", "Flexible timing"], ["1 km", "Work near home"], ["₹0", "Investment"]].map(x => (
          <div key={x[1]} style={{ textAlign: "center" }}>
            <b style={{ color: green, fontSize: "30px", fontFamily: serif }}>{x[0]}</b><br /><small>{x[1]}</small>
          </div>
        ))}
      </section>

      <section id="about" style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "45px", padding: "60px 7%" }}>
        <div style={{ flex: "1 1 380px", maxWidth: "520px" }}>
          <img src="/women.jpeg" alt="Gruha Sakhi women" style={{ width: "100%", height: "380px", objectFit: "cover", display: "block", borderRadius: "24px 180px 24px 24px", border: "4px solid " + gold, boxShadow: "0 18px 38px rgba(6,78,59,0.22)" }} />
        </div>
        <div style={{ flex: "1 1 420px" }}>
          <span style={label}>✦ ABOUT US</span>
          <h2 style={heading}>Why Gruha Sakhi <span style={{ color: gold, fontStyle: "italic" }}>Started</span></h2>
          <p style={{ fontSize: "16px", lineHeight: 1.8 }}>Every homemaker has a skill. Cooking, stitching, teaching, mehndi. But many women cannot go out for a job because of children, elders and home responsibilities.</p>
          <p style={{ fontSize: "16px", lineHeight: 1.8 }}>Gruha Sakhi started with one mission: <b style={{ color: green }}>help women earn a dignified income from home</b>, in their own time, near their own home, without any investment.</p>
          {[
            ["Dignity First", "Your skill has value. Your work deserves respect."],
            ["Family Friendly", "Work 2-4 hours daily, around your family time."],
            ["Near Your Home", "Customers from your own colony and nearby areas."],
          ].map(x => (
            <p key={x[0]} style={{ margin: "14px 0" }}><span style={{ color: gold }}>✦</span> <b style={{ color: green }}>{x[0]}:</b> {x[1]}</p>
          ))}
          <button onClick={() => setPage("earn")} style={{ ...btn, marginTop: "14px" }}>Join Our Mission →</button>
        </div>
      </section>

      <section id="services" style={{ textAlign: "center", padding: "50px 4% 60px" }}>
        <span style={label}>✦ WHAT WE DO</span>
        <h2 style={heading}>Our Services, <span style={{ color: gold, fontStyle: "italic" }}>Crafted for You</span></h2>
        <p>Choose work you love, earn on your terms, right from your home.</p>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "18px", marginTop: "32px" }}>
          {services.map(s => (
            <div key={s[2]} style={{ background: "white", width: "205px", borderRadius: "18px", overflow: "hidden", boxShadow: "0 8px 24px rgba(6,78,59,0.12)", paddingBottom: "20px" }}>
              <img src={s[0]} alt={s[2]} style={{ width: "205px", height: "130px", objectFit: "cover", display: "block" }} />
              <div style={{ background: cream, width: "54px", height: "54px", borderRadius: "50%", margin: "-27px auto 0", position: "relative", color: green, fontSize: "22px", display: "flex", alignItems: "center", justifyContent: "center", border: "3px solid white" }}>{s[1]}</div>
              <h3 style={{ color: green, fontFamily: serif, fontSize: "20px", margin: "10px 0 5px" }}>{s[2]}</h3>
              <p style={{ fontSize: "13px", lineHeight: 1.5, padding: "0 12px" }}>{s[3]}</p>
              <b style={{ color: gold, fontSize: "13px" }}>{s[4]} →</b>
            </div>
          ))}
        </div>
      </section>

      <section id="stories" style={{ textAlign: "center", padding: "10px 5% 60px" }}>
        <span style={label}>✦ SAKHI STORIES</span>
        <h2 style={heading}>Women Who <span style={{ color: gold, fontStyle: "italic" }}>Inspire Us</span></h2>
        <p>Real skills, real income, right from home.</p>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "18px", marginTop: "32px" }}>
          {[
            ["/cooking.jpeg", "Lakshmi Garu", "Cooking, Hyderabad", "I cook for 8 families near my home. I earn without leaving my children."],
            ["/mehndi.jpg", "Priya Garu", "Mehndi Artist, Secunderabad", "In wedding season I get bookings every week through Gruha Sakhi."],
            ["/tailoring.jpeg", "Anitha Garu", "Tailoring, Kukatpally", "My stitching skill became my income. Now I support my family proudly."],
          ].map(x => (
            <div key={x[1]} style={{ background: "white", width: "320px", padding: "30px 24px", borderRadius: "18px", boxShadow: "0 8px 24px rgba(6,78,59,0.12)" }}>
              <img src={x[0]} alt={x[1]} style={{ width: "84px", height: "84px", objectFit: "cover", borderRadius: "50%", border: "3px solid " + gold }} />
              <div style={{ color: gold, marginTop: "12px" }}>★★★★★</div>
              <p style={{ fontSize: "15px", lineHeight: 1.7, fontStyle: "italic" }}>"{x[3]}"</p>
              <b style={{ color: green, fontFamily: serif, fontSize: "20px" }}>{x[1]}</b><br />
              <small style={{ color: gold, fontWeight: "600" }}>{x[2]}</small>
            </div>
          ))}
        </div>
      </section>

      <section id="how" style={{ textAlign: "center", padding: "10px 5% 60px" }}>
        <span style={label}>✦ SIMPLE PROCESS</span>
        <h2 style={heading}>How It <span style={{ color: gold, fontStyle: "italic" }}>Works</span></h2>
        <p>Start earning in 4 simple steps. No investment, no experience needed.</p>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "18px", marginTop: "32px" }}>
          {[
            ["1", "Register Free", "Fill your name, mobile number and area."],
            ["2", "Choose Your Skill", "Cooking, mehndi, tailoring, tuition and more."],
            ["3", "Get Nearby Work", "We connect you with customers near your home."],
            ["4", "Earn & Grow", "Work 2-4 hours daily and earn with dignity."],
          ].map(x => (
            <div key={x[0]} style={{ background: "white", width: "240px", padding: "30px 20px", borderRadius: "18px", boxShadow: "0 8px 24px rgba(6,78,59,0.12)" }}>
              <div style={{ background: green, color: "#E7D8B7", width: "56px", height: "56px", borderRadius: "50%", margin: "0 auto", fontFamily: serif, fontSize: "26px", display: "flex", alignItems: "center", justifyContent: "center", border: "3px solid " + gold }}>{x[0]}</div>
              <h3 style={{ color: green, fontFamily: serif, fontSize: "22px" }}>{x[1]}</h3>
              <p style={{ fontSize: "14px", lineHeight: 1.6 }}>{x[2]}</p>
            </div>
          ))}
        </div>
      </section>

      <section style={{ margin: "0 5% 50px", background: "linear-gradient(135deg," + dark + "," + green + ")", color: "white", borderRadius: "24px", padding: "38px 5%", display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "20px" }}>
        <div>
          <small style={{ color: "#E7D8B7", letterSpacing: "3px" }}>✦ START TODAY</small>
          <h2 style={{ fontFamily: serif, fontSize: "38px", margin: "10px 0" }}>Earn from Home with <span style={{ color: "#E7D8B7", fontStyle: "italic" }}>Gruha Sakhi</span></h2>
          <p style={{ margin: 0 }}><FaPhoneAlt /> Talk to Us: <b>+91 96189 08456</b></p>
        </div>
        <button onClick={() => setPage("earn")} style={{ background: gold, color: "white", padding: "15px 30px", border: "none", borderRadius: "30px", fontWeight: "600", cursor: "pointer", fontFamily: "Poppins" }}>Register Free →</button>
      </section>

      <footer id="contact" style={{ background: dark, color: "white", display: "flex", flexWrap: "wrap", justifyContent: "space-between", padding: "22px 5%" }}>
        <span><b style={{ fontFamily: serif, fontSize: "22px" }}>Gruha Sakhi</b> &nbsp; Empowering homemakers, enriching homes.</span>
        <span>© 2026 Gruha Sakhi. Made with ♥ in India.</span>
      </footer>

      <a href="https://wa.me/919618908456?text=Hello%20Gruha%20Sakhi%2C%20I%20want%20to%20know%20more" target="_blank" rel="noreferrer" style={{ position: "fixed", right: "22px", bottom: "22px", background: "#25D366", color: "white", width: "60px", height: "60px", borderRadius: "50%", fontSize: "32px", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 8px 22px rgba(0,0,0,0.25)", zIndex: 20 }}>
        <FaWhatsapp />
      </a>
    </div>
  )
}

export default App