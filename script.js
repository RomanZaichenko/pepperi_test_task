$(document).ready(function() {
  const list = [];

  function validatePair(input) {
    const regex = /^\s*([a-zA-Z0-9]+)\s*=\s*([a-zA-Z0-9]+)\s*$/;
    const match = input.match(regex);
    if (!match) return null;
    return { name: match[1], value: match[2] };
  }

  function renderList() {
    $("#pairList").empty();
    list.forEach(pair => {
      $("#pairList").append(
        $("<option>").text(`${pair.name} = ${pair.value}`)
      );
    });
  }

  $("#addBtn").click(() => {
    const input = $("#pairInput").val().trim();
    const pair = validatePair(input);
    if (!pair) {
      alert("Invalid format! Use: name = value (letters/numbers only)");
      return;
    }
    list.push(pair);
    renderList();
    $("#pairInput").val("");
  });

  $("#sortName").click(() => {
    list.sort((a, b) => a.name.localeCompare(b.name));
    renderList();
  });

  $("#sortValue").click(() => {
    list.sort((a, b) => a.value.localeCompare(b.value));
    renderList();
  });

  $("#deleteBtn").click(() => {
    const selected = $("#pairList option:selected");
    selected.each(function() {
      const text = $(this).text();
      const [name, value] = text.split("=");
      const index = list.findIndex(p => p.name === name.trim() && p.value === value.trim());
      if (index >= 0) list.splice(index, 1);
    });
    renderList();
  });

  $("#showXml").click(() => {
    if (list.length === 0) {
      alert("No pairs to display!");
      return;
    }

    let xml = "<pairs>\n";
    list.forEach(pair => {
      xml += `  <pair name="${pair.name}" value="${pair.value}" />\n`;
    });
    xml += "</pairs>";

    $("#xmlContent").text(xml);
    $("#xmlOutput").removeClass("hidden");
  });
});
