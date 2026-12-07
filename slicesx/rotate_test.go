package slicesx

import (
	"slices"
	"testing"
)

func TestRotate(t *testing.T) {
	in := []int{1, 2, 3, 4, 5}
	if got, want := Rotate(in, 2), []int{3, 4, 5, 1, 2}; !slices.Equal(got, want) {
		t.Fatalf("Rotate(%v, 2) = %v, want %v", in, got, want)
	}
}

func TestRotateReturnsIndependentCopy(t *testing.T) {
	in := make([]int, 5, 10)
	copy(in, []int{1, 2, 3, 4, 5})

	got := Rotate(in, 1)
	got[0] = 99

	if in[1] == 99 {
		t.Fatalf("Rotate returned a slice sharing its backing array with the input")
	}
	if want := []int{1, 2, 3, 4, 5}; !slices.Equal(in, want) {
		t.Fatalf("Rotate modified its input: %v, want %v", in, want)
	}
}

func TestRotateWrapsAndEmpty(t *testing.T) {
	if got := Rotate([]int{1, 2, 3}, 4); !slices.Equal(got, []int{2, 3, 1}) {
		t.Fatalf("Rotate([1 2 3], 4) = %v, want [2 3 1]", got)
	}
	if got := Rotate(nil, 2); len(got) != 0 {
		t.Fatalf("Rotate(nil, 2) = %v, want empty", got)
	}
}
