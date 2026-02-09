const resolvedWrapper = (value) => {
  return Promise.resolve(value);
};
/* notes; this was testing whether i understand this:
 A Promise can hold a value
 A function can return that Promise
*/


const rejectedWrapper = (errorMessage) => {
  return Promise.reject(new Error(errorMessage));
}; 
/* concept being learned; wrap an error in a rejected Promise
So instead of a box with a value…
 success → resolved
 failure → rejected
Promises can end in two states:
fulfilled (success)
rejected (failure)
*/


const handleResolvedPromise = (promise) => {
   return promise.then((message) => {
    console.log(message);
    return message.toUpperCase();
  });
};



const handleResolvedOrRejectedPromise = (promise) => {
   return promise
    .then((message) => {
      console.log(message);
      return message.toUpperCase();
    })
    .catch((err) => {
      console.error(`Your error message was: ${err.message}`);
      return null;
    });
};




const pauseForMs = (ms) => {
    return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
};

module.exports = {
  resolvedWrapper,
  rejectedWrapper,
  handleResolvedPromise,
  handleResolvedOrRejectedPromise,
  pauseForMs,
};
