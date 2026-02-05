

export const formatNumberWithComma = (numb) => {
    let str = numb.toString().split(".");
    str[0] = str[0].replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    return str.join(".");
}
export const formatTimeAgo = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const seconds = Math.floor((now - date) / 1000);

    if (seconds < 60) return `${seconds} seconds ago`;
    if (seconds < 3600) return `${Math.floor(seconds/60)} minutes ago`;
    if (seconds < 86400) return `${Math.floor(seconds/3600)} hours ago`;
    return `${Math.floor(seconds/86400)} days ago`;
};

export const formatCreatedAtDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
        month: 'short',    // "Mar"
        day: '2-digit',   // "02"
        year: 'numeric'    // "2025"
    });
};


export const clearLocalStorageData = ()=>{
    localStorage.removeItem("UserDetails");
}


export const getStatus = (status)=>{
    let StringStatus = "";
    if (status === 0){
        StringStatus = <span className="badge-custom badge-danger-pill">Not Active</span>
    }
    if (status === 1){
        StringStatus = <span className="badge-custom badge-success-pill">Active</span>
    }
    return StringStatus;
}


export const getNameById = (id, Data) => {
    let Id = parseInt(id);
    let nameFound = "Name Not found";
    const record = Data.find((item) => item.id === Id);
    if (record) {
        nameFound = record.name;
    } else {
        return "No Record Found";
    }

    return nameFound;
};
















// export const getLocationDetailsGivenLandTitleId = (LandTitlesId, PlotNumbersData, LocationsData,NameType) => {
//     let nameFound = "Name Not found";
//     const locationNameRecord = PlotNumbersData.find((item) => item.landTitleId === LandTitlesId);
//     let locationName = parseInt(locationNameRecord.locationName);
//     if (locationName) {
//         const record = LocationsData.find((item) => item.id === parseInt(locationName));
//         if(record){
//             switch (NameType) {
//                 case "locationName":
//                     nameFound = record.locationName;
//                     break;
//                 case "district":
//                     nameFound = record.district;
//                     break;
//                 case "subCounty":
//                     nameFound = record.subCounty;
//                     break;
//                 case "parish":
//                     nameFound = record.parish;
//                     break;
//                 case "village":
//                     nameFound = record.village;
//                     break;
//                 case "region":
//                     nameFound = record.region;
//                     break;
//                 default:
//                     nameFound = "Name Not found"; 
//             }
//         }else{
//             return "Location Id Not Found";
//         }
//     } else {
//         return "Location Name Not Found";
//     }
//     return nameFound;
// };
// export const getPlotDetailsGivenLandTitleId = (LandTitleId, Data, NameType) => {
//     let nameFound = "Name Not found";
//     const record = Data.find((item) => item.landTitleId === LandTitleId);
//     if (record) {
//         switch (NameType) {
//             case "blockNumber":
//                 nameFound = record.blockNumber;
//                 break;
//             case "hectare":
//                 nameFound = record.hectare;
//                 break;
//             case "plotNumber":
//                 nameFound = record.plotNumber;
//                 break;
//             default:
//                 nameFound = "Name Not found"; 
//         }
//     } else {
//         return "No Record Found";
//     }
//     return nameFound;
// };

// export const getPlotNumberDetailsById = (id, Data, NameType) => {
//     let Id = parseInt(id);
//     let nameFound = "Name Not found";
//     const record = Data.find((item) => item.plotNumber === Id);
//     if (record) {
//         switch (NameType) {
//             case "blockNumber":
//                 nameFound = record.blockNumber;
//                 break;
//             case "hectare":
//                 nameFound = record.hectare;
//                 break;
//             case "plotNumber":
//                 nameFound = record.plotNumber;
//                 break;
//             default:
//                 nameFound = "Name Not found"; 
//         }
//     } else {
//         return "No Record Found";
//     }
//     return nameFound;
// };



// export const calculateItemTotalCash = (value,qty)=>{
//     const numericValue = parseInt(value);
//     if (!isNaN(numericValue)){
//         let price = numericValue*qty;
//         return price;
//     }
//     return 0;
// }