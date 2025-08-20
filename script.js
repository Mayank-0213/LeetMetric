document.addEventListener("DOMContentLoaded", function () {
  const searchButton = document.getElementById("search-btn");
  const usernameInput = document.getElementById("user-input");
  const statsContainer = document.querySelector(".stats-container");
  const easyProgressCircle = document.querySelector(".easy-progress");
  const mediumProgressCircle = document.querySelector(".medium-progress");
  const hardProgressCircle = document.querySelector(".hard-progress");
  const cardStatsContainer = document.querySelector(".card-stats");

  searchButton.addEventListener("click", function () {
    const username = usernameInput.value.trim();
    if (!username) return;

    fetch(`https://leetcode-stats-api.herokuapp.com/${username}`)
      .then((response) => response.json())
      .then((data) => {
        if (!data || data.status === "error") {
          cardStatsContainer.innerHTML = "<p style='color:red;'>No data found.</p>";
          return;
        }

        const {
          totalSolved,
          totalQuestions,
          easySolved,
          totalEasy,
          mediumSolved,
          totalMedium,
          hardSolved,
          totalHard
        } = data;

        const easyPercent = (easySolved / totalEasy) * 100;
        const mediumPercent = (mediumSolved / totalMedium) * 100;
        const hardPercent = (hardSolved / totalHard) * 100;

        easyProgressCircle.innerHTML = `
          <div style="color: white;">${easySolved}/${totalEasy}<br><span style="font-size: 16px;">Easy</span></div>
        `;
        mediumProgressCircle.innerHTML = `
          <div style="color: white;">${mediumSolved}/${totalMedium}<br><span style="font-size: 16px;">Medium</span></div>
        `;
        hardProgressCircle.innerHTML = `
          <div style="color: white;">${hardSolved}/${totalHard}<br><span style="font-size: 16px;">Hard</span></div>
        `;

        easyProgressCircle.style.background = `conic-gradient(green ${easyPercent}%, transparent 0)`;
        mediumProgressCircle.style.background = `conic-gradient(green ${mediumPercent}%, transparent 0)`;
        hardProgressCircle.style.background = `conic-gradient(green ${hardPercent}%, transparent 0)`;

        // Updated: Removed Total Submissions
        cardStatsContainer.innerHTML = `
          <p><strong>Total Questions Solved:</strong> ${totalSolved} / ${totalQuestions}</p>
          <p><strong>Easy:</strong> ${easySolved} solved of ${totalEasy}</p>
          <p><strong>Medium:</strong> ${mediumSolved} solved of ${totalMedium}</p>
          <p><strong>Hard:</strong> ${hardSolved} solved of ${totalHard}</p>
        `;
      })
      .catch((error) => {
        console.error("Error:", error);
        cardStatsContainer.innerHTML = "<p style='color:red;'>An error occurred while fetching data.</p>";
      });
  });
});
