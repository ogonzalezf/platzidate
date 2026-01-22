function getTimestamp() {
  return Date.now();
}

function getLongTime(locale = 'es-ES') { 
    const options = { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric', 
        hour: '2-digit', 
        minute: '2-digit', 
        second: '2-digit',
        timeZoneName: 'short'
    };
    return new Date().toLocaleTimeString(locale, options);
}

module.exports = {
    getTimestamp,
    getLongTime
};