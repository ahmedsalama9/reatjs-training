import React from "react";
import Container from "@mui/material/Container";
import Card from "@mui/material/Card";
import Divider from "@mui/material/Divider";

import Items from "./Items";
import TextField from "@mui/material/TextField";
import InputAdornment from "@mui/material/InputAdornment";
import AccountCircle from "@mui/icons-material/AccountCircle";
import Button from "@mui/material/Button";
import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import SendIcon from "@mui/icons-material/Send";

//external
import { v4 as uuidv4 } from "uuid";
import { useState } from "react";

function Todo() {


  return (
    <>
      <div style={{ textAlign: "center", fontSize: "40px" }}>
        <h2>My Tasks</h2>
      </div>
      <Divider variant="inset" component="li" />

      <Container fixed>
  

        <Items />
      </Container>
    </>
  );
}

export default Todo;
