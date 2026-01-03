import React, { useEffect, useState } from "react";
import axios from 'axios';
import { Questions } from "./SurveyList";
import { Pie } from "react-chartjs-2";
import { Chart, Tooltip, Legend, ArcElement } from "chart.js";
import 'bootstrap/dist/css/bootstrap.min.css';
import './MySurvey.css';
import ScrollToTop from '../HomeComponent/Scroll-top';

Chart.register(Tooltip, Legend, ArcElement);

export default function MySurvey() {
  const [showSurvey, setSurvey] = useState(true);
  const [res, setResult] = useState(null);
  const [quest, setQuest] = useState([]);
  const [Nosurvey, setNosurvey] = useState(false);

  useEffect(() => {
    const login = JSON.parse(localStorage.getItem("logeduser"))
    console.log(login.uname);
    axios.get('http://localhost:3001/mysurvey', { params: { uname: login.uname } })
      .then((response) => {
        const data = response.data;
        setQuest(data[0].surveys)
        console.log("user survey ", response.data[0].surveys);
      })
      .catch((error) => {
        console.error(error.message);
      });


  }, []);

  useEffect(() => {
    setNosurvey(quest.length === 0);
  }, [quest]);


  // const removeSurvey = async (index) => {
  //   if(confirm("Press Ok to remove survey")){
  //   try {
  //     const loggedUser = JSON.parse(localStorage.getItem("logeduser"));
  //     const username = loggedUser.uname;
  //     console.log(username);
      
  //     const res = await axios.delete("http://localhost:3001/remove", {
  //       data: { username, index }, // Pass data in DELETE request
  //     });
  
  //     if (res.status === 200) {
  //       window.location.reload();
  //       console.log(res.data.message); // Success
  //     }
  //   } catch (err) {
  //     console.error("Error deleting survey:", err.response?.data?.message || err.message);
  //   }
  // }else{}
  // };


const removeSurvey = async (index) => {
  swal({
    title: "Are you sure?",
    text: "Press OK to remove the survey",
    icon: "warning",
    buttons: ["Cancel", "OK"],
    dangerMode: true,
  }).then(async (confirmed) => {
    
    if (confirmed) {
      try {
        const loggedUser = JSON.parse(localStorage.getItem("logeduser"));
        const username = loggedUser.uname;
        console.log(username);

        const res = await axios.delete("http://localhost:3001/remove", {
          data: { username, index }, // Pass data in DELETE request
        });

        if (res.status === 200) {
          swal("Deleted!", "Survey has been removed.", "success").then(() => {
            window.location.reload();
          });
          console.log(res.data.message); // Success
        }
      } catch (err) {
        console.error("Error deleting survey:", err.response?.data?.message || err.message);
        swal("Error!", "Failed to delete the survey.", "error");
      }
    }
  });
};



  
  const Result = (index) => {
    const selectedSurvey = quest[index];
    console.log("Selected Survey:", selectedSurvey);
    setResult(selectedSurvey);
    setSurvey(false);
    console.log("quest", res);
  };
  console.log("res", res);
  const generateChartData = (questions) => {
    return {
      labels: questions.options
        ? [
            questions.options.option1.op1,
            questions.options.option2.op2,
            questions.options.option3.op3,
            questions.options.option4.op4,
          ]
        : [],
      datasets: [
        {
          label: "Survey Results",
          data: questions.options
            ? [
                questions.options.option1.op1count || 0,
                questions.options.option2.op2count || 0,
                questions.options.option3.op3count || 0,
                questions.options.option4.op4count || 0,
              ]
            : [0, 0, 0, 0],
          backgroundColor: [
            "rgba(135, 206, 235, 0.6)", 
            "rgba(144, 238, 144, 0.6)", 
            "rgba(250, 128, 114, 0.6)", 
            "rgba(255, 215, 0, 0.8)"
          ],
          hoverOffset: 4,
        },
      ],
    };
  };
  

  return (
    <div>
      <div className="my-survey-list ">
        <center>
          <h1 className="mystitle">MY SURVEY</h1>
          <h3 className="mysquote">Insights that matter. See what your audience thinks!</h3>
        </center>
        {showSurvey ? (
          <>
            <ScrollToTop />
            {Nosurvey ? (
              <div className="nosurvey">
                <img className="nosur-img" src="./NoSur.png" alt="no survey" />
              </div>
            ) : (
              <div className="d-flex flex-wrap justify-content-center my-sur-flex ">
                {quest.map((q, index) => (
                  <div className="m-5 p-5 surv" key={index}>
                    <p style={{ color: "white" }}>{q[0].surveyTopic}</p>
                    <button className="rem-but" onClick={() => removeSurvey(index)}>Remove</button>
                    <button className="res-but" onClick={() => Result(index)}>Show Results</button>
                  </div>
                ))}
              </div>
            )}
          </>
        ) : (
          <>
            <div className="survey-res">
              <ScrollToTop />
              <h1 className="res-topic">{res[0].surveyTopic}</h1>
              <div className="charts">
                {res[0].questions.map((questions, index) => {
                  const chartData = generateChartData(questions );
                  const allZero = chartData.datasets[0].data.every(count => count === 0);

                  return (
                    <div key={index} className="question-chart">
                      <h4 className="res-quest">{questions.question}</h4>
                      {allZero ? (
                        <>
                          <p className="no-sur-para">No one took this survey yet</p>
                          <img className="no-data-img" src="https://img.freepik.com/free-vector/hand-drawn-no-data-illustration_23-2150570252.jpg" alt="no data" />
                        </>
                      ) : (
                        <Pie data={chartData} />
                      )}
                    </div>
                  );
                })}
              </div>
              <button className="back" onClick={() => setSurvey(true)}>Back to Surveys</button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
