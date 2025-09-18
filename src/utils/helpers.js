
export const recordsPerPage = 20;

export const formatNumberWithComma = (numb) => {
    let str = numb.toString().split(".");
    str[0] = str[0].replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    return str.join(".");
}
export const formatCreatedAtDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
        month: 'short',    // "Mar"
        day: '2-digit',   // "02"
        year: 'numeric'    // "2025"
    });
};

export const statusData =[
    {id:1,name:"Active"},
    {id:0,name:"Not-Active"},

];

export const getStatusById = (id) => {
    let Id = parseInt(id) ;
    const status = statusData.find(item => item.id === Id);
    return status?.name || "Un-known"
};


export const getCategoriesNameById = (id, Data) => {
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