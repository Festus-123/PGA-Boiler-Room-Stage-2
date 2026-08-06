// The launch monitoring script

// A script that checks heardbase 360 API helath evry 5 minutes
// logs result with timestamp
// print / log clear alert message to cnsole and log failure with status code and time

const check_api_health = async () => {
  const healthApiUrl = " https://jsonplaceholder.typicode.com/posts";
  try {
    const timestamp: Date = new Date();

    const res = await fetch(`${healthApiUrl}`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (!res.ok) {
      console.log("Failed to fetch:", {
        status: res.status,
        succes: res.ok,
        timeStamp: timestamp ,
        message: res.statusText,
      });
      return;
    }

    console.log("Api health:", {
      "status:": res.status,
      success: res.ok,
      timestamp: timestamp,
    });
  } catch (error: any) {
    console.log("Error:", error.message);
  }
};

const interval_time_check = 60 * 5 * 1000

setInterval(() => {check_api_health()}, interval_time_check)
