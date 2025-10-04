/**
 * FetchModel - Fetch a model from the web server.
 * @param url - string - The URL to issue the GET request.
 * 
 * Returns: a Promise that should be filled
 * with the response of the GET request parsed
 * as a JSON object and returned in the property
 * named "data" of an object.
 * 
 * If the requests has an error the promise should be
 * rejected with an object contain the properties:
 *    status:  The HTTP response status
 *    statusText:  The statusText from the xhr request
 */

interface FetchResponse<T = any> {
  data: T;
}

interface FetchError {
  status: number;
  statusText: string;
}

function fetchModel<T = any>(url: string): Promise<FetchResponse<T>> {
  return new Promise<FetchResponse<T>>(function(resolve, reject) {
    // Load via AJAX
    console.log("Fetching data from: ", url);
    const request = new XMLHttpRequest();
    request.onreadystatechange = function() {
      // if request is not in ready state, continue to wait, continue next step.
      if (this.readyState !== 4) {
        return;
      }
      // if response is in wrong status, handle error.
      if (this.status !== 200) {
        reject({ status: this.status, statusText: this.statusText } as FetchError);
        return;
      }
      // if response is successful, receive data and send it to client.
      if (this.readyState === 4 && this.status === 200) {
        resolve({ data: JSON.parse(this.responseText) });
      } 
    };
    request.open("GET", url, true);  // Send GET request to server
    request.send();                  // Start the request sending 
  });
}

export default fetchModel;