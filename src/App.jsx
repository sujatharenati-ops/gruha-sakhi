import { useState, useEffect } from "react"
import { FaUtensils, FaHandSparkles, FaCut, FaBookOpen, FaCookieBite, FaHeart, FaPhoneAlt, FaWhatsapp } from "react-icons/fa"
import { supabase } from "./supabaseClient";
import "./App.css";

const green="#064E3B",dark="#043B2D",gold="#B9975B",beige="#FAF6EE",cream="#F3EAD8",serif="'Playfair Display', serif"
const btn={background:green,color:"white",padding:"14px 28px",border:"none",borderRadius:"30px",fontWeight:"600",cursor:"pointer",fontSize:"15px",fontFamily:"Poppins"}
const smallBtn={background:green,color:"white",padding:"8px 16px",border:"none",borderRadius:"20px",fontWeight:"600",cursor:"pointer",fontFamily:"Poppins",margin:"4px"}
const redBtn={...smallBtn,background:"#991B1B"}
const goldBtn={background:gold,color:"white",padding:"13px 26px",border:"none",borderRadius:"30px",fontWeight:"600",marginLeft:"12px",cursor:"pointer",fontFamily:"Poppins"}
const outlineBtn={background:"transparent",color:green,padding:"13px 26px",border:"1px solid "+gold,borderRadius:"30px",fontWeight:"600",marginLeft:"12px",cursor:"pointer",fontFamily:"Poppins"}
const input={padding:"13px",width:"320px",maxWidth:"90vw",boxSizing:"border-box",margin:"8px auto",display:"block",borderRadius:"10px",border:"1px solid #D8CDB8",fontSize:"15px",fontFamily:"Poppins",background:"white"}
const label={color:gold,letterSpacing:"3px",fontWeight:"600",fontSize:"13px"}
const heading={fontFamily:serif,fontSize:"46px",color:green,margin:"14px 0 5px",fontWeight:"600"}
const link={marginRight:"24px",color:"#1E293B",textDecoration:"none"}
const card={background:"white",maxWidth:"560px",margin:"14px auto",padding:"20px",borderRadius:"18px",boxShadow:"0 8px 24px rgba(6,78,59,0.12)",textAlign:"left"}
const wrap={fontFamily:"Poppins",background:beige,minHeight:"100vh",textAlign:"center",padding:"55px 20px",color:"#334155"}

function App(){
const [page,setPage]=useState("home"),[loading,setLoading]=useState(false),[services,setServices]=useState([]),[serviceList,setServiceList]=useState([]),[partners,setPartners]=useState([]),[myBookings,setMyBookings]=useState([]),[commissionPercent,setCommissionPercent]=useState(10),[areas,setAreas]=useState([])
const [user,setUser]=useState(()=>JSON.parse(localStorage.getItem("gs_user")||"null"))
const [login,setLogin]=useState({role:"sakhi",name:"",mobile:"",pin:""})
const [sakhi,setSakhi]=useState({name:"",mobile:"",pin:"",skill:"",area:"",my_price:"",available_time:""})
const [newSkill,setNewSkill]=useState({name:"",mobile:"",skill_name:"",description:"",expected_price:"",unit:"per service",area:""})
const [book,setBook]=useState({name:"",mobile:"",service:"",area:"",date:"",time:"",address:"",notes:"",sakhi_id:""})
const [admin,setAdmin]=useState({partners:[],services:[],requests:[],bookings:[],areas:[]})

useEffect(()=>{loadServices();loadPartners();loadSettings();loadAreas()},[])
useEffect(()=>{if(user&&user.role!=="admin")loadMyBookings();if(page==="admin")loadAdmin()},[user,page])

async function loadAreas(){const{data}=await supabase.from("areas").select("*").eq("is_active",true).order("name");setAreas(data||[])}
async function loadSettings(){const{data}=await supabase.from("settings").select("*").eq("id",1).maybeSingle();if(data)setCommissionPercent(Number(data.commission_percent))}
async function saveCommission(){const val=Number(document.getElementById("commission").value);if(val<0||val>100){alert("Commission 0 to 100 only");return}
const{error}=await supabase.from("settings").upsert([{id:1,commission_percent:val}])
if(error){alert("Settings table error: "+error.message);return}setCommissionPercent(val);alert("Commission saved: "+val+"%. Future bookings only.")}
async function addArea(){const name=document.getElementById("newarea").value.trim(),city=document.getElementById("newcity").value.trim()||"Hyderabad"
if(!name){alert("Enter area name");return}
const{error}=await supabase.from("areas").insert([{name,city,is_active:true}])
if(error){alert(error.message);return}alert(name+" area launched");loadAdmin();loadAreas()}
async function toggleArea(a){await supabase.from("areas").update({is_active:!a.is_active}).eq("id",a.id);loadAdmin();loadAreas()}
async function loadPartners(){const{data}=await supabase.from("partners").select("*").eq("status","approved").eq("availability",true).order("id");setPartners(data||[])}
async function loadServices(){
const{data,error}=await supabase.from("services").select("*").eq("is_active",true).order("id")
if(error){alert("Services error: "+error.message);return}setServiceList(data)
const images={"Cooking":"/cooking.jpeg","Sewing / Tailoring":"/tailoring.jpeg","Tuitions":"https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=600","Music Vocal":"https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=600","Instrumental Music":"https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=600","Business Setup Counselling":"https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600","Computers / AI for Everyone":"https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600","Events":"https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=600","Mehndi":"/mehndi.jpg","Beauty":"https://images.unsplash.com/photo-1560066984-138dadb4c035?w=600","Snacks & Pickles":"/pickles.jpg"}
const icons={"Cooking":<FaUtensils key="1"/>,"Sewing / Tailoring":<FaCut key="2"/>,"Tuitions":<FaBookOpen key="3"/>,"Music Vocal":<FaHeart key="4"/>,"Instrumental Music":<FaHeart key="5"/>,"Business Setup Counselling":<FaHeart key="6"/>,"Computers / AI for Everyone":<FaBookOpen key="7"/>,"Events":<FaHandSparkles key="8"/>,"Mehndi":<FaHandSparkles key="9"/>,"Beauty":<FaHandSparkles key="10"/>,"Snacks & Pickles":<FaCookieBite key="11"/>}
setServices(data.map(s=>[images[s.name]||"/cooking.jpeg",icons[s.name]||<FaHeart key={s.id}/>,s.name,s.description||"",s.min_price==s.max_price?"₹"+s.min_price+" onwards":"₹"+s.min_price+" - ₹"+s.max_price+" /"+s.unit.replace("per ","")]))}
async function loadMyBookings(){let q=supabase.from("bookings").select("*").order("id",{ascending:false});if(user.role==="sakhi")q=q.eq("sakhi_id",user.id);else if(user.role==="customer")q=q.eq("customer_mobile",user.mobile);const{data}=await q;setMyBookings(data||[])}
async function loadAdmin(){
const p=await supabase.from("partners").select("*").order("id",{ascending:false})
const s=await supabase.from("services").select("*").order("id")
const r=await supabase.from("service_requests").select("*").order("id",{ascending:false})
const b=await supabase.from("bookings").select("*").order("id",{ascending:false})
const a=await supabase.from("areas").select("*").order("name")
setAdmin({partners:p.data||[],services:s.data||[],requests:r.data||[],bookings:b.data||[],areas:a.data||[]});loadSettings()}

const selectedService=serviceList.find(s=>s.name===sakhi.skill)
const matchingSakhis=partners.filter(p=>p.skill===book.service&&(!book.area||p.area===book.area))
const selectedSakhi=partners.find(p=>String(p.id)===String(book.sakhi_id))
function saveUser(u){setUser(u);localStorage.setItem("gs_user",JSON.stringify(u))}
function logout(){setUser(null);localStorage.removeItem("gs_user");setPage("home")}
const back=<button onClick={()=>setPage("home")} style={{marginTop:"16px",background:"none",border:"none",color:green,cursor:"pointer",fontFamily:"Poppins"}}>← Back to Home</button>
const areaOptions=<>{areas.map(a=><option key={a.id} value={a.name}>{a.name}, {a.city}</option>)}</>

async function handleLogin(){
if(!login.mobile||!login.pin){alert("Enter mobile and PIN");return}setLoading(true)
if(login.role==="admin"){setLoading(false);if(login.mobile==="9618908456"&&login.pin==="1234"){saveUser({role:"admin",name:"Admin",mobile:login.mobile});setPage("admin")}else alert("Wrong admin mobile / PIN");return}
if(login.role==="sakhi"){const{data}=await supabase.from("partners").select("*").eq("mobile",login.mobile).eq("pin",login.pin).maybeSingle();setLoading(false);if(!data){alert("Wrong mobile / PIN");return}saveUser({...data,role:"sakhi"});setPage("dashboard");return}
let{data}=await supabase.from("customers").select("*").eq("mobile",login.mobile).maybeSingle()
if(!data){if(!login.name){setLoading(false);alert("New customer: enter name also");return}const r=await supabase.from("customers").insert([{name:login.name,mobile:login.mobile,pin:login.pin}]).select().single();if(r.error){setLoading(false);alert(r.error.message);return}data=r.data}
else if(data.pin!==login.pin){setLoading(false);alert("Wrong PIN");return}
setLoading(false);saveUser({...data,role:"customer"});setPage("orders")}

async function updateSakhi(fields){const{data,error}=await supabase.from("partners").update(fields).eq("id",user.id).select().single();if(error){alert(error.message);return}saveUser({...data,role:"sakhi"});loadPartners();alert("Saved. Future bookings only.")}
async function updateBooking(id,fields){const{error}=await supabase.from("bookings").update(fields).eq("id",id);if(error)alert(error.message);loadMyBookings();if(page==="admin")loadAdmin()}
async function adminPartner(id,status){await supabase.from("partners").update({status}).eq("id",id);loadAdmin();loadPartners()}
async function adminService(s){const min=document.getElementById("min"+s.id).value,max=document.getElementById("max"+s.id).value,unit=document.getElementById("unit"+s.id).value
const{error}=await supabase.from("services").update({min_price:min,max_price:max,unit}).eq("id",s.id)
if(error){alert(error.message);return}alert(s.name+" price updated.");loadAdmin();loadServices()}
async function adminToggleService(s){await supabase.from("services").update({is_active:!s.is_active}).eq("id",s.id);loadAdmin();loadServices()}
async function approveSkill(r){const{error}=await supabase.from("services").insert([{name:r.skill_name,description:r.description||"",min_price:r.expected_price||0,max_price:r.expected_price||0,unit:r.unit||"per service",is_active:true}])
if(error){alert(error.message);return}await supabase.from("service_requests").update({status:"approved"}).eq("id",r.id);alert(r.skill_name+" added as new service");loadAdmin();loadServices()}
async function rejectSkill(id){await supabase.from("service_requests").update({status:"rejected"}).eq("id",id);loadAdmin()}

async function handleJoin(){
if(!sakhi.name||!sakhi.mobile||!sakhi.pin||!sakhi.skill||!sakhi.area||!sakhi.my_price||!sakhi.available_time){alert("Fill all details");return}
if(sakhi.pin.length!==4){alert("PIN 4 numbers");return}
if(selectedService&&(Number(sakhi.my_price)<selectedService.min_price||Number(sakhi.my_price)>selectedService.max_price)){alert("Price between ₹"+selectedService.min_price+" and ₹"+selectedService.max_price);return}
setLoading(true);const{error}=await supabase.from("partners").insert([{name:sakhi.name,mobile:sakhi.mobile,pin:sakhi.pin,skill:sakhi.skill,area:sakhi.area,my_price:sakhi.my_price,available_time:sakhi.available_time,availability:true,status:"pending"}]);setLoading(false)
if(error){alert(error.message);return}alert("Welcome "+sakhi.name+"! Admin approval pending.");setPage("home")}
async function handleAddSkill(){
if(!newSkill.name||!newSkill.mobile||!newSkill.skill_name||!newSkill.area){alert("Fill name, mobile, skill, area");return}
const{error}=await supabase.from("service_requests").insert([{name:newSkill.name,mobile:newSkill.mobile,skill_name:newSkill.skill_name,description:newSkill.description,expected_price:newSkill.expected_price||null,unit:newSkill.unit,area:newSkill.area,status:"pending"}])
if(error){alert(error.message);return}alert("Skill request submitted.");setPage("home")}
async function handleBook(){
if(!book.name||!book.mobile||!book.service||!book.area||!book.date||!book.time||!book.sakhi_id){alert("Fill all, select service, area and Sakhi");return}
const price=Number(selectedSakhi.my_price||0)
const{data,error}=await supabase.from("bookings").insert([{customer_name:book.name,customer_mobile:book.mobile,sakhi_id:selectedSakhi.id,sakhi_name:selectedSakhi.name,service:book.service,area:book.area,date:book.date,time:book.time,address:book.address,notes:book.notes,booked_price:price,commission:price*commissionPercent/100,status:"new",payment_status:"pending"}]).select().single()
if(error){alert(error.message);return}alert("Booking Successful! ID: "+data.id+" Price: ₹"+price);setPage("home")}

if(page==="admin"&&user?.role==="admin"){
const totalCommission=admin.bookings.filter(b=>b.status==="completed"&&b.payment_status==="received").reduce((a,b)=>a+Number(b.commission||0),0)
return(<div style={wrap}><h1 style={{color:green,fontFamily:serif,fontSize:"42px"}}>Admin Panel</h1>
<div style={card}><b>Total Sakhis: {admin.partners.length}</b><br/>Total Bookings: {admin.bookings.length}<br/>Commission Collected: <b>₹{totalCommission}</b><br/>Pending Skills: {admin.requests.filter(r=>r.status==="pending").length}<br/>Launch Areas: {admin.areas.filter(a=>a.is_active).map(a=>a.name).join(", ")}
<hr style={{border:"1px solid "+cream}}/><b>Commission %</b><br/>
<input id="commission" type="number" defaultValue={commissionPercent} key={commissionPercent} style={{width:"90px",padding:"10px",margin:"8px 4px"}}/> %
<button style={smallBtn} onClick={saveCommission}>Save Commission</button>
<br/><small>Future bookings only.</small></div>

<h2 style={{color:green,fontFamily:serif}}>Launch Areas</h2>
<div style={card}><b>Add New Area</b><br/>
<input id="newarea" placeholder="Area Name, example: Ameerpet" style={{padding:"10px",margin:"8px 4px"}}/>
<input id="newcity" placeholder="City" defaultValue="Hyderabad" style={{padding:"10px",margin:"8px 4px",width:"120px"}}/>
<button style={smallBtn} onClick={addArea}>+ Launch Area</button></div>
{admin.areas.map(a=><div key={a.id} style={card}><b>{a.name}, {a.city}</b> {a.is_active?"(Live)":"(Inactive)"} | Sakhis: {admin.partners.filter(p=>p.area===a.name).length} | Bookings: {admin.bookings.filter(b=>b.area===a.name).length}<br/>
<button style={smallBtn} onClick={()=>toggleArea(a)}>{a.is_active?"Deactivate":"Activate"}</button></div>)}

<h2 style={{color:green,fontFamily:serif}}>Sakhis</h2>
{admin.partners.map(p=><div key={p.id} style={card}><b>{p.name}</b> - {p.skill}<br/>{p.mobile} | {p.area} | ₹{p.my_price} | {p.available_time}<br/>Status: <b>{p.status}</b><br/>
<button style={smallBtn} onClick={()=>adminPartner(p.id,"approved")}>Approve</button><button style={redBtn} onClick={()=>adminPartner(p.id,"rejected")}>Reject</button><button style={redBtn} onClick={()=>adminPartner(p.id,"blocked")}>Block</button></div>)}
<h2 style={{color:green,fontFamily:serif}}>Services & Prices</h2>
{admin.services.map(s=><div key={s.id} style={card}><b>{s.name}</b> {s.is_active?"(Active)":"(Inactive)"}<br/>
Min ₹ <input id={"min"+s.id} type="number" defaultValue={s.min_price} style={{width:"90px",padding:"8px"}}/> Max ₹ <input id={"max"+s.id} type="number" defaultValue={s.max_price} style={{width:"90px",padding:"8px"}}/> <input id={"unit"+s.id} defaultValue={s.unit} style={{width:"110px",padding:"8px"}}/><br/>
<button style={smallBtn} onClick={()=>adminService(s)}>Save Price</button><button style={smallBtn} onClick={()=>adminToggleService(s)}>{s.is_active?"Deactivate":"Activate"}</button></div>)}
<h2 style={{color:green,fontFamily:serif}}>Add My Skill Requests</h2>
{admin.requests.map(r=><div key={r.id} style={card}><b>{r.skill_name}</b> - ₹{r.expected_price} {r.unit}<br/>{r.name} | {r.mobile} | {r.area}<br/>{r.description}<br/>Status: <b>{r.status}</b><br/>
{r.status==="pending"&&<><button style={smallBtn} onClick={()=>approveSkill(r)}>Approve as Service</button><button style={redBtn} onClick={()=>rejectSkill(r.id)}>Reject</button></>}</div>)}
<h2 style={{color:green,fontFamily:serif}}>All Bookings</h2>
{admin.bookings.map(b=><div key={b.id} style={card}><b>#{b.id} {b.service} ₹{b.booked_price}</b> Commission ₹{b.commission}<br/>Customer: {b.customer_name} {b.customer_mobile}<br/>Sakhi: {b.sakhi_name} | {b.area} | {b.date} {b.time}<br/>Status: <b>{b.status}</b> Payment: <b>{b.payment_status}</b></div>)}
<button onClick={logout} style={btn}>Logout</button><br/>{back}</div>)}

if(page==="login")return(<div style={wrap}><h1 style={{color:green,fontFamily:serif,fontSize:"44px",marginBottom:"5px"}}>Login</h1>
<p style={{color:gold,letterSpacing:"2px",fontSize:"13px",fontWeight:"600"}}>SAKHI / CUSTOMER / ADMIN</p>
<select value={login.role} onChange={e=>setLogin({...login,role:e.target.value})} style={input}><option value="sakhi">I am Sakhi</option><option value="customer">I am Customer</option><option value="admin">Admin</option></select>
{login.role==="customer"&&<input placeholder="Your Name (new customer)" value={login.name} onChange={e=>setLogin({...login,name:e.target.value})} style={input}/>}
<input placeholder="Mobile Number" value={login.mobile} onChange={e=>setLogin({...login,mobile:e.target.value})} style={input}/>
<input placeholder="4 Number PIN" type="password" maxLength="4" value={login.pin} onChange={e=>setLogin({...login,pin:e.target.value})} style={input}/>
<button onClick={handleLogin} disabled={loading} style={{...btn,marginTop:"12px"}}>{loading?"Checking...":"Login →"}</button><br/>
<button onClick={()=>setPage("earn")} style={{marginTop:"16px",background:"none",border:"none",color:green,cursor:"pointer",fontFamily:"Poppins"}}>New Sakhi? Register Free</button><br/>{back}</div>)

if(page==="dashboard"&&user?.role==="sakhi"){
const done=myBookings.filter(b=>b.status==="completed"),total=done.reduce((a,b)=>a+Number(b.booked_price||0)-Number(b.commission||0),0),due=done.filter(b=>b.payment_status==="received").reduce((a,b)=>a+Number(b.commission||0),0)
return(<div style={wrap}><h1 style={{color:green,fontFamily:serif}}>Namaste, {user.name}</h1><p>{user.skill} | {user.area} | {user.status}</p>
<div style={card}><b>Available: {user.availability?"ON":"OFF"}</b><br/><button style={smallBtn} onClick={()=>updateSakhi({availability:!user.availability})}>Turn {user.availability?"OFF":"ON"}</button>
<input type="number" defaultValue={user.my_price} id="myprice" style={{...input,margin:"10px 0"}}/>
<select defaultValue={user.available_time} id="mytime" style={{...input,margin:"10px 0"}}><option>Morning 6 AM - 12 PM</option><option>Afternoon 12 PM - 4 PM</option><option>Evening 4 PM - 8 PM</option><option>Full Day</option></select>
<button style={smallBtn} onClick={()=>updateSakhi({my_price:document.getElementById("myprice").value,available_time:document.getElementById("mytime").value})}>Save Price & Time</button>
<p><b>Total Earning: ₹{total}</b><br/>Commission Due: ₹{due}</p></div>
<h2 style={{color:green,fontFamily:serif}}>My Bookings</h2>
{myBookings.map(b=><div key={b.id} style={card}><b>#{b.id} {b.service} ₹{b.booked_price}</b><br/>{b.customer_name} {b.customer_mobile}<br/>{b.date} {b.time} {b.area}<br/>Status: <b>{b.status}</b> Payment: <b>{b.payment_status}</b><br/>
{b.status==="new"&&<><button style={smallBtn} onClick={()=>updateBooking(b.id,{status:"accepted"})}>Accept</button><button style={redBtn} onClick={()=>updateBooking(b.id,{status:"cancelled"})}>Reject</button></>}
{b.status==="accepted"&&<button style={smallBtn} onClick={()=>updateBooking(b.id,{status:"started"})}>Start</button>}
{b.status==="started"&&<button style={smallBtn} onClick={()=>updateBooking(b.id,{status:"completed"})}>Complete</button>}
{b.status==="completed"&&b.payment_status!=="received"&&<button style={smallBtn} onClick={()=>updateBooking(b.id,{payment_status:"received"})}>Payment Received</button>}</div>)}
<button onClick={logout} style={btn}>Logout</button><br/>{back}</div>)}

if(page==="orders"&&user?.role==="customer")return(<div style={wrap}><h1 style={{color:green,fontFamily:serif}}>My Orders</h1>
{myBookings.map(b=><div key={b.id} style={card}><b>#{b.id} {b.service} ₹{b.booked_price}</b><br/>Sakhi: {b.sakhi_name}<br/>{b.area} | {b.date} {b.time} Status: <b>{b.status}</b><br/>
{["new","accepted"].includes(b.status)&&<button style={redBtn} onClick={()=>updateBooking(b.id,{status:"cancelled"})}>Cancel</button>}
<button style={smallBtn} onClick={()=>setPage("book")}>Re-book</button></div>)}
<button onClick={logout} style={btn}>Logout</button><br/>{back}</div>)

if(page==="addskill")return(<div style={wrap}><h1 style={{color:green,fontFamily:serif,fontSize:"44px",marginBottom:"5px"}}>+ Add My Skill</h1>
<p style={{color:gold,letterSpacing:"2px",fontSize:"13px",fontWeight:"600"}}>YOUR NEW SKILL, ADMIN WILL APPROVE</p>
<input placeholder="Your Name" onChange={e=>setNewSkill({...newSkill,name:e.target.value})} style={input}/>
<input placeholder="Mobile Number" onChange={e=>setNewSkill({...newSkill,mobile:e.target.value})} style={input}/>
<input placeholder="My Skill, example: Yoga, Baking" onChange={e=>setNewSkill({...newSkill,skill_name:e.target.value})} style={input}/>
<input placeholder="Description" onChange={e=>setNewSkill({...newSkill,description:e.target.value})} style={input}/>
<input placeholder="Expected Price" type="number" onChange={e=>setNewSkill({...newSkill,expected_price:e.target.value})} style={input}/>
<select onChange={e=>setNewSkill({...newSkill,unit:e.target.value})} style={input}><option>per service</option><option>per hour</option><option>per class</option><option>per day</option><option>per piece</option><option>per session</option><option>per order</option></select>
<select value={newSkill.area} onChange={e=>setNewSkill({...newSkill,area:e.target.value})} style={input}><option value="">Select Your Area</option>{areaOptions}</select>
<button onClick={handleAddSkill} style={{...btn,marginTop:"12px"}}>Submit Skill →</button><br/>{back}</div>)

if(page==="earn")return(<div style={wrap}><h1 style={{color:green,fontFamily:serif,fontSize:"44px",marginBottom:"5px"}}>Join Gruha Sakhi</h1>
<p style={{color:gold,letterSpacing:"2px",fontSize:"13px",fontWeight:"600"}}>NOW LIVE IN {areas.map(a=>a.name.toUpperCase()).join(", ")}</p>
<input placeholder="Your Name" onChange={e=>setSakhi({...sakhi,name:e.target.value})} style={input}/>
<input placeholder="Mobile Number" onChange={e=>setSakhi({...sakhi,mobile:e.target.value})} style={input}/>
<input placeholder="Create 4 Number PIN" type="password" maxLength="4" onChange={e=>setSakhi({...sakhi,pin:e.target.value})} style={input}/>
<select onChange={e=>setSakhi({...sakhi,skill:e.target.value})} style={input}><option value="">Select Your Skill</option>{serviceList.map(s=><option key={s.id} value={s.name}>{s.name} ₹{s.min_price}-{s.max_price}</option>)}</select>
<input placeholder="My Price" type="number" onChange={e=>setSakhi({...sakhi,my_price:e.target.value})} style={input}/>
<select value={sakhi.area} onChange={e=>setSakhi({...sakhi,area:e.target.value})} style={input}><option value="">Select Your Area</option>{areaOptions}</select>
<select onChange={e=>setSakhi({...sakhi,available_time:e.target.value})} style={input}><option value="">Available Time</option><option>Morning 6 AM - 12 PM</option><option>Afternoon 12 PM - 4 PM</option><option>Evening 4 PM - 8 PM</option><option>Full Day</option></select>
<button onClick={handleJoin} disabled={loading} style={{...btn,marginTop:"12px"}}>{loading?"Submitting...":"Register Free →"}</button><br/>
<button onClick={()=>setPage("addskill")} style={{...outlineBtn,marginLeft:0,marginTop:"14px"}}>+ Add My Skill</button><br/>{back}</div>)

if(page==="book")return(<div style={wrap}><h1 style={{color:green,fontFamily:serif,fontSize:"44px",marginBottom:"5px"}}>Book a Service</h1>
<p style={{color:gold,letterSpacing:"2px",fontSize:"13px",fontWeight:"600"}}>NOW LIVE IN {areas.map(a=>a.name.toUpperCase()).join(", ")}</p>
<input placeholder="Your Name" onChange={e=>setBook({...book,name:e.target.value})} style={input}/>
<input placeholder="Mobile Number" onChange={e=>setBook({...book,mobile:e.target.value})} style={input}/>
<select value={book.service} onChange={e=>setBook({...book,service:e.target.value,sakhi_id:""})} style={input}><option value="">Select Service</option>{serviceList.map(s=><option key={s.id} value={s.name}>{s.name} ₹{s.min_price}-{s.max_price}</option>)}</select>
<select value={book.area} onChange={e=>setBook({...book,area:e.target.value,sakhi_id:""})} style={input}><option value="">Select Your Area</option>{areaOptions}</select>
<select value={book.sakhi_id} onChange={e=>setBook({...book,sakhi_id:e.target.value})} style={input}><option value="">Select Sakhi</option>{matchingSakhis.map(p=><option key={p.id} value={p.id}>{p.name} - {p.area} - ₹{p.my_price}</option>)}</select>
{book.service&&book.area&&matchingSakhis.length===0&&<p style={{color:"#B45309"}}>No approved Sakhi for this service in {book.area} yet.</p>}
<input type="date" onChange={e=>setBook({...book,date:e.target.value})} style={input}/>
<input type="time" onChange={e=>setBook({...book,time:e.target.value})} style={input}/>
<input placeholder="Address" onChange={e=>setBook({...book,address:e.target.value})} style={input}/>
<input placeholder="Notes" onChange={e=>setBook({...book,notes:e.target.value})} style={input}/>
<button onClick={handleBook} style={{...btn,marginTop:"12px"}}>Confirm Booking →</button><br/>
<a href={"https://wa.me/919618908456?text="+encodeURIComponent("Hello Gruha Sakhi, I want to book "+book.service+" in "+book.area)} target="_blank" rel="noreferrer" style={{color:green,display:"inline-block",marginTop:"14px"}}>Or Book on WhatsApp</a><br/>{back}</div>)

return(<div style={{fontFamily:"Poppins",color:"#334155",background:beige}}>
<style>{`html,body{overflow-x:hidden!important;margin:0!important}@media(max-width:768px){nav{flex-direction:column!important;gap:10px!important;text-align:center!important;padding:16px 5%!important}nav>div{width:100%!important;text-align:center!important}nav a{display:inline-block!important;margin:4px 8px!important;font-size:14px!important}h1{font-size:44px!important;line-height:1.15!important}h2{font-size:32px!important}section{padding-left:6%!important;padding-right:6%!important}img{max-width:100%!important}button{margin-bottom:10px!important}}`}</style>
<nav style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"14px 5%",background:"#FFFDF8",position:"sticky",top:0,zIndex:10,boxShadow:"0 2px 14px rgba(6,78,59,0.1)"}}>
<div><b style={{color:green,fontSize:"32px",fontFamily:serif}}>Gruha <span style={{color:gold,fontStyle:"italic"}}>Sakhi</span></b><div style={{fontSize:"10px",letterSpacing:"3px",color:gold}}>A COMMUNITY FOR HOMEMAKERS</div></div>
<div style={{fontWeight:"500",fontSize:"15px"}}><a href="#" style={{...link,color:gold,borderBottom:"2px solid "+gold,paddingBottom:"5px"}}>Home</a><a href="#about" style={link}>About Us</a><a href="#services" style={link}>Our Services</a><a href="#stories" style={link}>Stories</a><a href="#how" style={link}>How It Works</a><a href="#contact" style={{color:"#1E293B",textDecoration:"none"}}>Contact</a></div>
<div>{user?<button onClick={()=>setPage(user.role==="sakhi"?"dashboard":user.role==="customer"?"orders":"admin")} style={{...outlineBtn,marginLeft:0,marginRight:"10px"}}>Hi, {user.name.split(" ")[0]} ✓ Dashboard</button>
:<button onClick={()=>setPage("login")} style={{...outlineBtn,marginLeft:0,marginRight:"10px"}}>Login</button>}
<button onClick={()=>setPage("earn")} style={btn}>Join Our Community →</button></div>
</nav>
<section style={{display:"flex",flexWrap:"wrap",alignItems:"center",gap:"45px",padding:"55px 7%",background:"linear-gradient(135deg,#FFFDF8,"+cream+")"}}>
<div style={{flex:"1 1 420px"}}>
<span style={{border:"1px solid "+gold,color:green,padding:"8px 18px",borderRadius:"25px",fontSize:"12px",letterSpacing:"2px",fontWeight:"600"}}>NOW LIVE IN {areas.map(a=>a.name.toUpperCase()).join(", ")}</span>
<h1 style={{fontFamily:serif,fontSize:"64px",lineHeight:1.08,margin:"24px 0 14px",fontWeight:"600",color:green}}>Your Skill.<br/>Your Home.<br/><span style={{color:gold,fontStyle:"italic"}}>Your Income.</span></h1>
<p style={{fontSize:"17px",lineHeight:1.7,maxWidth:"520px"}}>Turn your cooking, stitching, teaching and talent into weekly income, right from your home and your own colony. No investment. No travelling. Only respect and earning.</p>
<button onClick={()=>setPage("earn")} style={btn}>I Want to Earn →</button>
<button onClick={()=>{setBook({...book,service:"",sakhi_id:""});setPage("book")}} style={outlineBtn}>I Want to Book</button>
<button onClick={()=>setPage("addskill")} style={goldBtn}>+ Add My Skill</button>
<p style={{marginTop:"24px"}}><span style={{color:gold}}>★★★★★</span> <b>Verified Sakhis ✓ Fair Prices ✓ Pay by UPI ✓</b><br/><small>Launching area by area, starting {areas.map(a=>a.name).join(", ")}</small></p>
</div>
<div style={{flex:"1 1 450px",maxWidth:"680px"}}><img src="/women.jpeg" alt="Group of women" style={{width:"100%",height:"420px",objectFit:"cover",display:"block",borderRadius:"220px 220px 24px 24px",border:"4px solid "+gold,boxShadow:"0 18px 38px rgba(6,78,59,0.25)"}}/></div>
</section>
<section style={{display:"flex",flexWrap:"wrap",justifyContent:"space-around",gap:"20px",background:"#FFFDF8",padding:"26px 6%",borderTop:"1px solid "+cream,borderBottom:"1px solid "+cream}}>
{[["₹500+","Earn per day"],["2-4 Hours","Flexible timing"],["1 km","Work near home"],["₹0","Investment"]].map(x=><div key={x[1]} style={{textAlign:"center"}}><b style={{color:green,fontSize:"30px",fontFamily:serif}}>{x[0]}</b><br/><small>{x[1]}</small></div>)}
</section>
<section id="about" style={{display:"flex",flexWrap:"wrap",alignItems:"center",gap:"45px",padding:"60px 7%"}}>
<div style={{flex:"1 1 380px",maxWidth:"520px"}}><img src="/women.jpeg" alt="Gruha Sakhi women" style={{width:"100%",height:"380px",objectFit:"cover",display:"block",borderRadius:"24px 180px 24px 24px",border:"4px solid "+gold,boxShadow:"0 18px 38px rgba(6,78,59,0.22)"}}/></div>
<div style={{flex:"1 1 420px"}}><span style={label}>✦ ABOUT US</span><h2 style={heading}>Why Gruha Sakhi <span style={{color:gold,fontStyle:"italic"}}>Started</span></h2>
<p style={{fontSize:"16px",lineHeight:1.8}}>Every homemaker has a skill. Cooking, stitching, teaching, mehndi. But many women cannot go out for a job because of children, elders and home responsibilities.</p>
<p style={{fontSize:"16px",lineHeight:1.8}}>Gruha Sakhi started with one mission: <b style={{color:green}}>help women earn a dignified income from home</b>, in their own time, near their own home, without any investment.</p>
<p style={{fontSize:"16px",lineHeight:1.8}}><b style={{color:green}}>Vision:</b> Financial freedom for every homemaker through her inborn skill.<br/><b style={{color:green}}>Mission:</b> Services by colony members, for colony members, with 100% quality for every penny spent.</p>
{[["Dignity First","Your skill has value. Your work deserves respect."],["Family Friendly","Work 2-4 hours daily, around your family time."],["Near Your Home","Customers from your own colony and nearby areas."]].map(x=><p key={x[0]} style={{margin:"14px 0"}}><span style={{color:gold}}>✦</span> <b style={{color:green}}>{x[0]}:</b> {x[1]}</p>)}
<button onClick={()=>setPage("earn")} style={{...btn,marginTop:"14px"}}>Join Our Mission →</button></div>
</section>
<section id="services" style={{textAlign:"center",padding:"50px 4% 60px"}}><span style={label}>✦ WHAT WE DO</span>
<h2 style={heading}>Our Services, <span style={{color:gold,fontStyle:"italic"}}>Crafted for You</span></h2><p>Choose work you love, earn on your terms, right from your home.</p>
<div style={{display:"flex",flexWrap:"wrap",justifyContent:"center",gap:"18px",marginTop:"32px"}}>
{services.map(s=><div key={s[2]} style={{background:"white",width:"205px",borderRadius:"18px",overflow:"hidden",boxShadow:"0 8px 24px rgba(6,78,59,0.12)",paddingBottom:"20px"}}>
<img src={s[0]} alt={s[2]} style={{width:"205px",height:"130px",objectFit:"cover",display:"block"}}/>
<div style={{background:cream,width:"54px",height:"54px",borderRadius:"50%",margin:"-27px auto 0",position:"relative",color:green,fontSize:"22px",display:"flex",alignItems:"center",justifyContent:"center",border:"3px solid white"}}>{s[1]}</div>
<h3 style={{color:green,fontFamily:serif,fontSize:"20px",margin:"10px 0 5px"}}>{s[2]}</h3>
<p style={{fontSize:"13px",lineHeight:1.5,padding:"0 12px"}}>{s[3]}</p><b style={{color:gold,fontSize:"13px"}}>{s[4]}</b><br/>
<button onClick={()=>{setBook({...book,service:s[2],sakhi_id:""});setPage("book")}} style={{...btn,padding:"10px 22px",marginTop:"12px",fontSize:"14px"}}>Book Now →</button></div>)}
</div></section>
<section id="stories" style={{textAlign:"center",padding:"10px 5% 60px"}}><span style={label}>✦ SAKHI STORIES</span>
<h2 style={heading}>Women Who <span style={{color:gold,fontStyle:"italic"}}>Inspire Us</span></h2><p>Real skills, real income, right from home.</p>
<div style={{display:"flex",flexWrap:"wrap",justifyContent:"center",gap:"18px",marginTop:"32px"}}>
{[["/cooking.jpeg","Lakshmi Garu","Cooking, Hyderabad","I cook for 8 families near my home. I earn without leaving my children."],
["/mehndi.jpg","Priya Garu","Mehndi Artist, Secunderabad","In wedding season I get bookings every week through Gruha Sakhi."],
["/tailoring.jpeg","Anitha Garu","Tailoring, Kukatpally","My stitching skill became my income. Now I support my family proudly."]].map(x=>
<div key={x[1]} style={{background:"white",width:"320px",padding:"30px 24px",borderRadius:"18px",boxShadow:"0 8px 24px rgba(6,78,59,0.12)"}}>
<img src={x[0]} alt={x[1]} style={{width:"84px",height:"84px",objectFit:"cover",borderRadius:"50%",border:"3px solid "+gold}}/>
<div style={{color:gold,marginTop:"12px"}}>★★★★★</div><p style={{fontSize:"15px",lineHeight:1.7,fontStyle:"italic"}}>"{x[3]}"</p>
<b style={{color:green,fontFamily:serif,fontSize:"20px"}}>{x[1]}</b><br/><small style={{color:gold,fontWeight:"600"}}>{x[2]}</small></div>)}
</div></section>
<section id="how" style={{textAlign:"center",padding:"10px 5% 60px"}}><span style={label}>✦ SIMPLE PROCESS</span>
<h2 style={heading}>How It <span style={{color:gold,fontStyle:"italic"}}>Works</span></h2><p>Start earning in 4 simple steps. No investment, no experience needed.</p>
<div style={{display:"flex",flexWrap:"wrap",justifyContent:"center",gap:"18px",marginTop:"32px"}}>
{[["1","Register Free","Fill your name, mobile number and area."],["2","Choose Your Skill","Cooking, mehndi, tailoring, tuition and more."],["3","Get Nearby Work","We connect you with customers near your home."],["4","Earn & Grow","Work 2-4 hours daily and earn with dignity."]].map(x=>
<div key={x[0]} style={{background:"white",width:"240px",padding:"30px 20px",borderRadius:"18px",boxShadow:"0 8px 24px rgba(6,78,59,0.12)"}}>
<div style={{background:green,color:"#E7D8B7",width:"56px",height:"56px",borderRadius:"50%",margin:"0 auto",fontFamily:serif,fontSize:"26px",display:"flex",alignItems:"center",justifyContent:"center",border:"3px solid "+gold}}>{x[0]}</div>
<h3 style={{color:green,fontFamily:serif,fontSize:"22px"}}>{x[1]}</h3><p style={{fontSize:"14px",lineHeight:1.6}}>{x[2]}</p></div>)}
</div></section>
<section style={{margin:"0 5% 50px",background:"linear-gradient(135deg,"+dark+","+green+")",color:"white",borderRadius:"24px",padding:"38px 5%",display:"flex",flexWrap:"wrap",justifyContent:"space-between",alignItems:"center",gap:"20px"}}>
<div><small style={{color:"#E7D8B7",letterSpacing:"3px"}}>✦ START TODAY</small>
<h2 style={{fontFamily:serif,fontSize:"38px",margin:"10px 0"}}>Earn from Home with <span style={{color:"#E7D8B7",fontStyle:"italic"}}>Gruha Sakhi</span></h2>
<p style={{margin:0}}><FaPhoneAlt/> Talk to Us: <b>+91 96189 08456</b></p></div>
<button onClick={()=>setPage("earn")} style={{background:gold,color:"white",padding:"15px 30px",border:"none",borderRadius:"30px",fontWeight:"600",cursor:"pointer",fontFamily:"Poppins"}}>Register Free →</button>
</section>
<footer id="contact" style={{background:dark,color:"white",display:"flex",flexWrap:"wrap",justifyContent:"space-between",padding:"22px 5%"}}>
<span><b style={{fontFamily:serif,fontSize:"22px"}}>Gruha Sakhi</b> &nbsp; Empowering homemakers, enriching homes.</span>
<span>© 2026 Gruha Sakhi. Made with ♥ in India.</span></footer>
<a href="https://wa.me/919618908456?text=Hello%20Gruha%20Sakhi%2C%20I%20want%20to%20know%20more" target="_blank" rel="noreferrer" style={{position:"fixed",right:"22px",bottom:"22px",background:"#25D366",color:"white",width:"60px",height:"60px",borderRadius:"50%",fontSize:"32px",display:"flex",alignItems:"center",justifyContent:"center",boxShadow:"0 8px 22px rgba(0,0,0,0.25)",zIndex:20}}><FaWhatsapp/></a>
</div>)
}
export default App