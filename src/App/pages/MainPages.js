import React, { useEffect, useState } from 'react';
import "../utilities/Main.css";
import Box from '@mui/material/Box';
import Tab from '@mui/material/Tab';
import TabContext from '@mui/lab/TabContext';
import TabList from '@mui/lab/TabList';
import TabPanel from '@mui/lab/TabPanel';
import Slider from './mainPages/Slider';
import Contacts from './mainPages/Contacts';
import Quotes from './mainPages/Quotes';

const MainPages = () => {
const [value, setValue] = useState('1');

const handleChange = (event, newValue) => {
    setValue(newValue);
};

useEffect(()=>{
    // fetchData();
},[])


return (
    <div>
        <Box sx={{ width: '100%', typography: 'body1' }}>
            <TabContext value={value}>
                <div className="card">
                    <div className="card-title">Main Pages</div>
                    <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
                        <TabList onChange={handleChange}>
                            <Tab label="HOME SLIDER" value="1" />
                            <Tab label="CONTACT US" value="2" />
                            <Tab label="QUOTES" value="3" />
                        </TabList>
                    </Box>
                </div>
                <TabPanel value="1">
                    <Slider />
                </TabPanel>
                <TabPanel value="2">
                    <Contacts />
                </TabPanel>
                <TabPanel value="3">
                    <Quotes />
                </TabPanel>
            </TabContext>
        </Box>
    </div>
);
};

export default MainPages;