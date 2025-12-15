import React from "react";

import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import AddCircleIcon from "@mui/icons-material/AddCircle";
import EditIcon from "@mui/icons-material/Edit";
import HighlightOffIcon from "@mui/icons-material/HighlightOff";
import DoneOutlineIcon from "@mui/icons-material/DoneOutline";
import Grid from "@mui/material/Grid";
import IconButton from "@mui/material/IconButton";
import { v4 as uuidv4 } from "uuid";
import TextField from "@mui/material/TextField";
import InputAdornment from "@mui/material/InputAdornment";
import AccountCircle from "@mui/icons-material/AccountCircle";
import Button from "@mui/material/Button";
import SendIcon from "@mui/icons-material/Send";
import { useState, useEffect } from "react";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";

function Items() {
  // to add new task
  const [textInput, setTextInput] = useState("");
  const [taskList, setTaskList] = useState([]);
  const [deleteDialog, setDeleteDialog] = useState(false);
  const [taskId, setTaskId] = useState(null);

  const [taskUpdatedId, setTaskUpdatedId] = useState(null);
  const [updateDialog, setUpdateDialog] = useState(false);
  const [taskUpdate, setTaskUpdate] = useState([{ title: "" }]);

  const [taskFilter, setTaskFilter] = useState("All");

  // const filterToggleComplated = taskList.filter((item) => {
  //   return item.isComplated;
  // });

  // const filterToggleNotComplated = taskList.filter((item) => {
  //   return !item.isComplated;
  // });

  const taskFilterClick = () => {
    if (taskFilter === "Done") {
      return taskList.filter((item) => item.isComplated);
    } else if (taskFilter === "NotDone") {
      return taskList.filter((item) => !item.isComplated);
    }

  };

  const addBtn = () => {
    const taskData = {
      id: uuidv4(),
      title: textInput,
      details: "",
      isComplated: false,
    };

    const taskStored = [...taskList, taskData];
    setTaskList(taskStored);
    localStorage.setItem("tasks_stored", JSON.stringify(taskStored));
  };

  //  update state of is compalated or not
  const doneBtn = (Taskid) => {
    const updateBtn = taskList.map((taskItem) => {
      if (taskItem.id === Taskid) {
        if (taskItem.isComplated) {
          taskItem.isComplated = false;
        } else {
          taskItem.isComplated = true;
        }
      }
      return taskItem;
    });

    setTaskList(updateBtn);
    localStorage.setItem("tasks_stored", JSON.stringify(updateBtn));
  };

  // delete task item
  const handelClick = (id) => {
    setTaskId(id);
    setDeleteDialog(true);
  };

  // to update click action
  const handelUpdateClick = (id) => {
    setTaskUpdatedId(id);
    setUpdateDialog(true);
  };

  // to handel close the delete dialog
  const handelClose = () => {
    setDeleteDialog(false);
  };

  // to hande close the update dialog
  const handelUpdateClose = () => {
    setUpdateDialog(false);
  };

  // to delete confirmed
  const confirmedDelete = () => {
    const deleteTask = taskList.filter((item) => item.id !== taskId);

    setTaskList(deleteTask);
    localStorage.setItem("tasks_stored", JSON.stringify(deleteTask));
    setDeleteDialog(false);
  };

  // to update the field task
  const updateBtn = () => {
    const taskUpdatebtn = taskList.map((item) => {
      if (item.id === taskUpdatedId) {
        return { ...item, title: taskUpdate.title };
      } else {
        return item;
      }
    });

    setTaskUpdate(taskUpdatebtn);
  };

  useEffect(() => {
    const getTasks = JSON.parse(localStorage.getItem("tasks_stored"));
    setTaskList(getTasks);
  }, []);

  return (
    <>
      {/**CRUD btns */}
      <ToggleButtonGroup
        color="primary"
        size="small"
        exclusive
        aria-label="Platform"
        value={taskFilter}
        onChange={(e) =>  setTaskFilter(e.target.value) }
        onClick={taskFilterClick}
      >
        <ToggleButton
          style={{
            marginBlock: "25px",
            fontSize: "15px",
            fontWeight: "bold",
          }}
          value="All"
        >
          All Tasks
        </ToggleButton>
        <ToggleButton
          style={{
            marginBlock: "25px",
            fontSize: "15px",
            fontWeight: "bold",
          }}
          value="Done"
        >
          Done
        </ToggleButton>
        <ToggleButton
          style={{
            marginBlock: "25px",
            fontSize: "15px",
            fontWeight: "bold",
          }}
          value="NotDone"
        >
          Not Done
        </ToggleButton>
      </ToggleButtonGroup>
      {taskList.map((item) => (
        <CardContent
          key={item.id}
          className="cardContent"
          sx={{
            color: "white",
            background: "#1a237e",
            padding: 2,
            borderRadius: 3,
            marginBlock: 2,
          }}
        >
          <Grid
            container
            direction="row"
            spacing={2}
            alignItems="center"
            sx={{
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <Grid item xs={8}>
              <Typography
                gutterBottom
                sx={{ fontSize: 22, fontWeight: "bold" }}
              >
                {item.title}
              </Typography>
              <Typography
                gutterBottom
                sx={{ fontSize: 14, fontWeight: "bold" }}
              >
                {item.details}
              </Typography>
            </Grid>

            <Grid
              item
              xs={4}
              sx={{
                display: "flex",
                justifyContent: "flex-end",
                gap: "6px",
              }}
            >
              {/**check btn */}
              <IconButton
                onClick={() => doneBtn(item.id)}
                className="btnAction"
                aria-label="done"
                sx={{
                  color: item.isComplated ? "#fff" : "#0d47a1",
                  background: item.isComplated ? "#004d40" : "#fff",
                }}
              >
                {item.details}
                <DoneOutlineIcon />
              </IconButton>
              {/*******check btn **********/}
              <IconButton
                onClick={() => handelUpdateClick(item.id)}
                className="btnAction"
                aria-label="edit"
                sx={{ color: "#004d40", background: "#fff" }}
              >
                <EditIcon />
              </IconButton>

              {/*******delete btn **********/}
              <IconButton
                onClick={() => handelClick(item.id)}
                aria-label="delete"
                sx={{ color: "#fff", background: "red" }}
              >
                <HighlightOffIcon />
              </IconButton>
            </Grid>
          </Grid>
        </CardContent>
      ))}

      <Grid container spacing={34}>
        <Grid size={8}>
          <TextField
            value={textInput.title}
            onChange={(e) => setTextInput(e.target.value)}
            style={{
              marginBlock: "25px",
              width: "100%",
              position: "relative",
              right: "50px",
              left: "50px",
            }}
            id="input-with-icon-textfield"
            label="Add Your Task"
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <AccountCircle />
                  </InputAdornment>
                ),
              },
            }}
            variant="standard"
          />
        </Grid>
        <Grid size={4} style={{ marginBlock: "25px" }}>
          <Button
            className="btnAction"
            variant="contained"
            endIcon={<SendIcon />}
            onClick={addBtn}
            disabled={textInput.length <= 2}
          >
            Add Task
          </Button>
        </Grid>
      </Grid>

      {/**delete dialog */}
      <Dialog
        onClose={handelClose}
        open={deleteDialog}
        aria-labelledby="responsive-dialog-title"
      >
        <DialogTitle id="responsive-dialog-title">
          Are You Sure, You Want To Delete It?
        </DialogTitle>
        <DialogContent>
          <DialogContentText>you can not undo it...</DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handelClose} autoFocus>
            Cancel
          </Button>
          <Button onClick={confirmedDelete} style={{ color: "red" }} autoFocus>
            Delete
          </Button>
        </DialogActions>
      </Dialog>
      {/******delete dialog ******/}

      {/**edit dialog */}
      <Dialog open={updateDialog} onClose={handelUpdateClose}>
        <DialogTitle>Update The Task</DialogTitle>
        <DialogContent>
          <DialogContentText>
            You can update your task now, and click done after you finish.
          </DialogContentText>
          <TextField
            value={taskUpdate.title}
            id="input-with-icon-textfield"
            label="New Task"
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <AccountCircle />
                  </InputAdornment>
                ),
              },
            }}
            variant="standard"
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={handelUpdateClose}>Cancel</Button>
          <Button onClick={updateBtn}>Done</Button>
        </DialogActions>
      </Dialog>
      {/**************edit dialog ********************/}
    </>
  );
}

export default Items;
