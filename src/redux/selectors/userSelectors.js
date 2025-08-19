

export const selectUser = (state) => state.user.user;

export const selectUserTasks = (state) => state.user.user.tasks;

export const selectTaskInd = (state) => state.taskInd.value;