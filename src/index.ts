function apiFunc(location: string) {
    fetch(location)
    .then(function(response) {
        return response.json();
    })
    .then(function(response) {
        console.log(response)
    })
    .catch(function(err) {
        console.log("hello");
        console.log(err);
    })

}

apiFunc("https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/london?key=BVWWFYEFD8CY594K8ME7ADWH7");