import "./App.css";
import { useEffect, useState } from "react";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import CloudIcon from "@mui/icons-material/Cloud";
import Button from "@mui/material/Button";
import axios from "axios";
import moment from "moment";
import "moment/min/locales";
import { useTranslation } from 'react-i18next';

function App() {
    const { t, i18n } = useTranslation();
  const [temp, setTemp] = useState({
    number: null,
    description: "",
    min: null,
    max: null,
    icon:null
  });
  const [locale,setLocale]=useState("ar");
 function handleLanguageClick(){
    if(locale=="en"){
      setLocale("ar");
              i18n.changeLanguage("ar");
              moment.locale("ar");


    }else{
      setLocale("en");
              i18n.changeLanguage("en");
              moment.locale("en");


    }
        setDateAndTime(moment().format('MMMM Do YYYY, h:mm:ss a'));

 }
     const direction= locale=="ar"?"rtl":"ltr";

 const [dateAndTime,setDateAndTime]=useState("");
 useEffect(()=>{
        i18n.changeLanguage(locale);

 },[]);


  useEffect(() => {

    const controller = new AbortController();
    setDateAndTime(moment().format('MMMM Do YYYY, h:mm:ss a'));
    axios
      .get(
        "https://api.openweathermap.org/data/2.5/weather?lat=32.708516&lon=36.562378&appid=0ca74d8da5fd0a0fa25f44a35e1b568a",
        {
          signal: controller.signal,
        }
      )
      .then((response) => {
        console.log(response)
        setTemp({
          number: Math.round(response.data.main.temp - 273.15),
          min: Math.round(response.data.main.temp_min - 273.15),
          max: Math.round(response.data.main.temp_max - 273.15),
          description: response.data.weather[0].description,
          responseicon:`https://openweathermap.org/payload/api/media/file/${response.data.weather[0].icon}.png`,
        });
      })
      .catch((error) => {
        if (error.name !== "CanceledError") {
          console.log(error);
        }
      });

    return () => {
      controller.abort();
    };
  }, []);

  return (
    <Container maxWidth="sm">
      <div
        style={{
          height: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          flexDirection: "column",
        }}
      >
        <div
          dir={direction}
          style={{
            background: "rgb(28 52 91 /36%)",
            width: "100%",
            color: "white",
            borderRadius: "15px",
            boxShadow: "0px 11px 1px rgba(0,0,0, 0.05)",
          }}
        >
          <div>
            <div
              style={{
                display: "flex",
                alignItems: "end",
                justifyContent: "start",
              }}
              dir="rtl"
            >
              <Typography variant="h1" style={{ marginRight: "20px" }}>
                {t("Swaidaa")}
              </Typography>

              <Typography variant="h6" style={{ marginRight: "20px" }}>
                 {dateAndTime}

              </Typography>
            </div>

            <hr />

            <div style={{ display: "flex", justifyContent: "space-around" }}>
              <div>
                <div style={{display :"flex",justifyContent:"center",alignItems:"center"}}>
                <Typography
                  variant="h1"
                  style={{ marginRight: "20px", textAlign: "right" }}
                >
                  {temp.number}
                </Typography>
                <img src={temp.responseicon}/>
                </div>
            

                <Typography
                  variant="h6"
                  style={{ marginRight: "20px", textAlign: "right" }}
                >
                 {t(temp.description)} 
                </Typography>

                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <h5>{t("min")}: {temp.min}</h5>
                  <h5 style={{ margin: "0px 5px" }}>|</h5>
                  <h5>{t("max")}: {temp.max}</h5>
                </div>
              </div>

              <CloudIcon style={{ fontSize: "200px", color: "white" }} />
            </div>
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "end", width: "100%" }}>
          <Button variant="text" style={{ color: "white" }} onClick={handleLanguageClick}>
            {locale=="en"?"arabic":"english"}
          </Button>
        </div>
      </div>
    </Container>
  );
}

export default App;