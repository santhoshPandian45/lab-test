import React, { useState } from 'react'

import { BrowserRouter, Routes, Route } from "react-router-dom";
import AddLabTest from './AddLabTest';
import LabTest from './LabTest';

const App = () => {

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/AddLabTest" element={<AddLabTest />} />
        <Route path="/LabTest" element={<LabTest />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App 