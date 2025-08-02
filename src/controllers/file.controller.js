const { writeFile, readFile, renameFile } = require("../filesystem");

const writes = async (req, res) => {
  const { content } = req.body;
  try {
    const result = await writeFile(content);
    res.send(result);
  } catch (err) {
    res.status(500).send({ status: "error", message: err });
  }
};

const reads = async (req, res) => {
  try {
    const data = await readFile();
    res.send(data);
  } catch (err) {
    res.status(500).send({ status: "error", message: err });
  }
};

const renameFileController = async (req, res) => {
  try {
    const { oldName, newName } = req.body;

    if (!oldName || !newName) {
      return res.status(400).json({ status: "error", message: "Old name and new name are required" });
    }

    const result = await renameFile(oldName, newName);
    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ status: "error", message: error.message || error });
  }
};

module.exports = {
  writes,
  reads,
  renameFileController,
};








