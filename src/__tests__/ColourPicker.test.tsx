import { fireEvent, render, screen } from "@testing-library/react";
import { ColourPicker } from "@/components/theme/ColourPicker";

describe("ColourPicker", () => {
  it("shows the selected colour and reports changes", () => {
    const onChange = jest.fn();
    render(<ColourPicker color="#4f46e5" onChange={onChange} />);

    const input = screen.getByLabelText("Accent colour");
    expect(input).toHaveValue("#4f46e5");
    expect(screen.getByText("#4F46E5")).toBeInTheDocument();

    fireEvent.change(input, { target: { value: "#12ab34" } });
    expect(onChange).toHaveBeenCalledWith("#12ab34");
  });
});
