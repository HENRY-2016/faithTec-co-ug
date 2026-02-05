import React, { useEffect, useState } from 'react';
import "../utilities/Main.css";
import Box from '@mui/material/Box';
import Tab from '@mui/material/Tab';
import TabContext from '@mui/lab/TabContext';
import TabList from '@mui/lab/TabList';
import TabPanel from '@mui/lab/TabPanel';
import Services from './camerasPages/Services';
import Categories from './camerasPages/Categories';

const CamerasPages = () => {
const [value, setValue] = useState('1');

const handleChange = (event, newValue) => {
    setValue(newValue);
};

useEffect(()=>{
},[])


return (
    <div>
        <Box sx={{ width: '100%', typography: 'body1' }}>
            <TabContext value={value}>
                <div className="card">
                    <div className="card-title">CAMERAS SERVICES</div>
                    <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
                        <TabList onChange={handleChange}>
                            <Tab label="CATEGORIES" value="1" />
                            <Tab label="SERVICES" value="2" />
                        </TabList>
                    </Box>
                </div>
                <TabPanel value="1">
                    <Categories />
                </TabPanel>
                <TabPanel value="2">
                    <Services />
                </TabPanel>
            </TabContext>
        </Box>
    </div>
);
};

export default CamerasPages;